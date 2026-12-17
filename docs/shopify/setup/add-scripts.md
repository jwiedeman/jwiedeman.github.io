---
title: Add scripts and tags
summary: The four ways to get a third-party script onto a Shopify store, which pages each one reaches, and how to check that it works.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/overview
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/manage
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/code
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/testing
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels
  - https://shopify.dev/docs/apps/build/marketing/pixels
  - https://shopify.dev/docs/storefronts/themes/tools/code-editor
  - https://shopify.dev/docs/storefronts/themes/architecture/layouts
  - https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/configuration
  - https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation
  - https://shopify.dev/docs/apps/build/checkout/technologies
  - https://shopify.dev/docs/api/customer-privacy
  - https://shopify.dev/docs/api/liquid/objects/request
  - https://changelog.shopify.com/posts/the-checkout-liquid-theme-file-is-being-deprecated
order: 1
---

Choose by what the script has to do:

| The script... | Use | Runs on |
|---|---|---|
| Has an app made by the vendor | The app. It installs an **app pixel**, an **app embed**, or both | Depends on which it installs |
| Shows something or reads the page (chat, reviews, A/B tests, heatmaps) | **Theme code** | Storefront only |
| Measures purchases or checkout steps | **Custom pixel** | Storefront, checkout, thank you and order status pages |

Prefer the vendor's app if there is one. Shopify does not support custom pixels, and nobody updates pasted code for you.

Add each script **one way only**. The same tool in the theme and in a pixel counts everything twice.

## Theme code

1. Go to **[[fact:shopify#edit_code_path]]**. Choose **Duplicate** in the same menu first if you want a copy to fall back on.
2. Open `layout/theme.liquid`. Every storefront page is rendered through it.
3. Paste the script just above `</head>`, below the line `{{ content_for_header }}`. Keep that line; the file cannot be saved without it.
4. Click **Save**.

```liquid
{% unless request.design_mode %}
  <script async src="https://cdn.example.com/widget.js" data-site="SITE-ID"></script>
{% endunless %}
```

`request.design_mode` is true inside the theme editor, so this keeps your own editing out of the data. `async` stops the script from holding up the page.

Two things catch people out:

- The code belongs to **this theme**. Publish another theme and the script is gone.
- It is **not** held back by the cookie banner. See [consent](#consent).

To load a script on one kind of page, wrap it in a condition such as `{% if request.page_type == 'product' %}`.

## App embed

Some apps add their script through a switch in the theme editor instead of editing your code.

1. Install the app.
2. Open **[[fact:shopify#app_embeds_path]]**.
3. Turn the app on and click **Save**.

Embeds are off after installation, and they are switched on per theme. Check them again after you publish a new theme. They cannot run in checkout or on the order status page.

## Custom pixel

A custom pixel is JavaScript that listens for Shopify's [customer events](doc:shopify/reference/events) and sends them on.

1. Go to **[[fact:shopify#customer_events_path]]** and start a new custom pixel.
2. Give it a name and click **Add pixel**.
3. Under **Customer privacy**, set **Permission** and **Data sale** to match what the tool does.
4. Paste JavaScript only. Remove `<script>` tags, `<noscript>` blocks and any other HTML.
5. Click **Save**, then **Connect pixel**. A saved pixel that is not connected does nothing.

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

Most vendors need either the library or the `fetch` call, not both.

## What the sandbox breaks

Pixels do not run in your page. A custom pixel runs in a sandboxed iframe, which Shopify calls *lax*. An app pixel runs in a web worker with no document at all, called *strict*.

| In a normal page | In a custom pixel |
|---|---|
| `window.location` is the page address | It is the sandbox's address. Use `event.context.document.location.href` |
| `document.cookie` reads the store's cookies | Use `await browser.cookie.get('name')` and `browser.cookie.set(...)`. `browser.localStorage` and `browser.sessionStorage` work the same way |
| The tool finds clicks, forms, scrolling and emails by itself | It finds nothing. [Publish your own events](doc:shopify/setup/data-layer) or use Shopify's DOM events |
| The tool can draw on the page | It cannot. Chat, banners, pop-ups and A/B tests do not work |
| Variables and functions from the theme are available | They are not, and the theme cannot see the pixel's |

## App pixels

App pixels arrive with an app and are listed on the same **Customer events** page. They differ from custom pixels in three ways:

- The app developer sets the privacy requirements. You can view them but not change them.
- There is no disconnect button. Uninstall the app, or change the setting inside it.
- Their data access defaults to **Optimized**, which lets Shopify pause data to a marketing pixel it decides is receiving more than it needs. Open the pixel and choose **Always on** if a tool goes quiet. Analytics apps are not affected.

Some apps also receive events from Shopify's servers, which ad blockers cannot stop. Ask the vendor whether theirs does. Consent still applies to those events.

## Checkout and order status, by plan

| Page | Basic, Grow, Advanced | Plus |
|---|---|---|
| Contact, shipping, payment | Pixels | Pixels, plus checkout app extensions for visible content |
| Thank you and order status | Pixels, plus app extensions | The same |
| Customer account pages | Pixels, `page_viewed` only, and only with a custom subdomain for accounts | The same |

Plus does not buy the right to paste JavaScript into checkout. No plan has that now:

- `checkout.liquid` stopped working for the contact, shipping and payment steps on August 13, 2024.
- `checkout.liquid` and the **Additional scripts** box no longer run on the thank you and order status pages. Scripts added there by apps stopped on [[fact:shopify#order_status_scripts_end_plus]] for Plus and on [[fact:shopify#order_status_scripts_end_other]] for everyone else.
- An **Additional scripts** field remains for the post-purchase page, only in stores with a post-purchase app.

Guides that say to paste a purchase script into **Settings → Checkout** are out of date. Use a pixel.

## Consent

Pixels follow the store's privacy settings. In regions where you require consent, a pixel waits until the visitor agrees, then receives the events it missed on that page. New custom pixels require both Marketing and Analytics permission and count as a data sale.

Theme code follows nothing unless you write it to. This loads a script only once analytics is allowed. It must sit below `{{ content_for_header }}`:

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

Use `marketingAllowed()` for advertising tools. More in [consent](doc:shopify/setup/consent).

## Check that it is live

**Theme code and embeds.** Open the store in a private window, view the page source and search for the script's address. Then look for its request in the browser's Network tab.

**Pixels.** The page source shows nothing useful. Instead:

1. Open the pixel in **[[fact:shopify#customer_events_path]]** and confirm its status is **Connected**.
2. Click **Test**. The store opens with the Shopify Pixel Helper.
3. If it says **Pixel is awaiting consent**, accept cookies or click **Give consent to continue test**.
4. View a product, add it to the cart, start checkout and place a test order. A green dot means your code ran. A red dot means it threw an error; click it to read the message.
5. Check the vendor's own live view. The helper proves that your code ran, not that the vendor accepted the data.

The helper tests one pixel at a time, clears its log on every page load, and does not work on private-mode or headless stores.

## Old script tags from apps

Many older apps injected their code with Shopify's `ScriptTag` API. Apps built by partners have not been able to create these since October 1, 2026, and Shopify stops loading the remaining ones on [[fact:shopify#script_tags_end]]. If an app you rely on still works this way, ask its developer about the replacement before then. You will not find its code in your theme, because Shopify adds it when the page is served.
