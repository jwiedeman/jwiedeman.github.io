---
title: Slow loading
summary: Set loadStrategy to on-user-interaction so the cart stays out of the first render. The price is that a very early click on a buy button is lost.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.snipcart.com/v3/setup/installation
    quotes:
      - "By default, when the loadStrategy property is omitted, Snipcart will load immediately."
      - "If the user hasn't interacted with the page after 2,750 milliseconds, Snipcart will be loaded."
      - "The timeoutDuration option can be used to change the time, in milliseconds, after which the cart is loaded."
      - 'Setting the loadStrategy option to "manual" will allow you to load Snipcart when you want using JavaScript.'
      - 'f=["focus","mouseover","touchmove","scroll","keydown"];window.LoadSnipcart=o;'
      - "function o(){if(a)return;a=!0;"
      - 'n=document.createElement("div"),n.id="snipcart"'
      - 'document.body.appendChild(n)'
  - url: https://docs.snipcart.com/v3/release-notes
    quotes:
      - "New way to install Snipcart that improves performance."
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.js
    quotes:
      - 'this.document.addEventListener("click",this.documentClickEventListener)'
      - '"snipcart-add-item":function(t,e)'
      - 'cartSettings:{configAddProductBehavior:window.SnipcartSettings.addProductBehavior'
      - 'https://cdn.snipcart.com/themes/v3.9.1/l10n/'
  - url: https://docs.snipcart.com/v3/setup/products
    quotes:
      - "Avoid linking to a large image; try to use an optimized one."
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.css
    quotes:
      - "@import url(https://fonts.bunny.net/css?family=Montserrat:300,500|Open+Sans:300,600)"
order: 3
---

Snipcart does not serve your pages, so slow hosting and large photos are yours to fix; see [LCP](doc:concepts/web-performance/lcp). The cart adds a script and a stylesheet, which then fetch a translation file[^3] and web fonts from `fonts.bunny.net`.[^5] On December 22, 2026, we measured version 3.9.1 at about 270 KB of compressed script, which unpacks to 1 MB, and 13 KB of compressed styles. Every page with the snippet loads them, whether or not anyone buys.

## Hold the cart back

Look at the settings in your snippet:

```html
<script>
  window.SnipcartSettings = {
    publicApiKey: 'YOUR_API_KEY',
    loadStrategy: 'on-user-interaction',
    timeoutDuration: 5000
  };
  // Snipcart's loader code follows here
</script>
```

| `loadStrategy` | When the cart loads[^1] |
|---|---|
| Left out | At once. The slowest choice |
| `on-user-interaction` | When the visitor moves the mouse, scrolls, swipes or presses a key, or after 2,750 milliseconds. `timeoutDuration` changes that limit |
| `manual` | When your code calls `window.LoadSnipcart()` |

Speed tests do not touch the page. So with the default limit, a test on a slow connection can still catch the cart loading at 2.75 seconds. Raise the limit if the cart shows up in your results, but remember that anything waiting for `snipcart.ready` waits as well.

If your site has a plain `<script src=".../snipcart.js">` tag and a stylesheet link instead of a loader, it uses the older install. The loader came with version 3.4.0.[^2] Replace both tags with the current snippet. Move any `data-` settings, such as the API key, into `SnipcartSettings`, because the cart reads them from there once that object exists.[^3] The loader creates the `<div id="snipcart">` element if the page has none.[^1]

## The price of waiting

The cart starts listening for clicks on buy buttons only once it is running,[^3] and the loader does not remember earlier clicks. On a phone, a visitor whose first act is to tap **Add to cart** may see nothing happen.

On pages where people buy straight away, load the cart at once and keep the delay everywhere else. On product pages, put this after the snippet, inside `<body>`:

```html
<script>
  window.LoadSnipcart();
</script>
```

The function exists with every strategy, and calling it twice does no harm. Called from the `<head>` it fails, because it adds an element to a `<body>` that does not exist yet, and later calls then do nothing.[^1] We have not run this on a live store.

## The product image in the cart

`data-item-image` is the picture shown in the cart. Snipcart asks you not to point it at a large file.[^4] Use a thumbnail, not the photo from the product page.
