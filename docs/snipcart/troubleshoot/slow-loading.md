---
title: Slow loading and layout shift
summary: Set loadStrategy to on-user-interaction so the cart stays out of the first render, and reserve room for the item count and total, which stay empty until it loads.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.js
    quotes:
      - this.document.addEventListener("click",this.documentClickEventListener)
      - "\"snipcart-add-item\":function(t,e)"
      - cartSettings:{configAddProductBehavior:window.SnipcartSettings.addProductBehavior
      - https://cdn.snipcart.com/themes/v3.9.1/l10n/
      - Array.from(this.document.querySelectorAll("."+r));o<a.length;o++)a[o].innerHTML=i
      - document.documentElement.classList.add(e)
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.css
    quotes:
      - "@import url(https://fonts.bunny.net/css?family=Montserrat:300,500|Open+Sans:300,600)"
      - .snipcart-modal__container{position:fixed;top:0;left:0;width:100%;height:100%
      - .snipcart-cart--opened{overflow:hidden}.snipcart-sidecart--opened::-webkit-scrollbar{width:0}
  - url: https://docs.snipcart.com/v3/setup/installation
    quotes:
      - By default, when the loadStrategy property is omitted, Snipcart will load immediately.
      - If the user hasn't interacted with the page after 2,750 milliseconds, Snipcart will be loaded.
      - The timeoutDuration option can be used to change the time, in milliseconds, after which the cart is loaded.
      - Setting the loadStrategy option to "manual" will allow you to load Snipcart when you want using JavaScript.
      - f=["focus","mouseover","touchmove","scroll","keydown"];window.LoadSnipcart=o;
      - function o(){if(a)return;a=!0;
      - n=document.createElement("div"),n.id="snipcart"
      - document.body.appendChild(n)
  - url: https://docs.snipcart.com/v3/release-notes
    quotes:
      - New way to install Snipcart that improves performance.
  - url: https://docs.snipcart.com/v3/setup/products
    quotes:
      - Avoid linking to a large image; try to use an optimized one.
  - url: https://docs.snipcart.com/v3/setup/cart-summary
    quotes:
      - by adding snipcart-items-count or snipcart-total-price class on an HTML element
      - <span class="snipcart-items-count"></span>
  - url: https://web.dev/articles/cls
    quotes:
      - Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations.
---

Snipcart does not serve your pages, so slow hosting and large photos are yours to fix; see [LCP](doc:concepts/web-performance/lcp). The cart adds a script and a stylesheet, which then fetch a translation file[^1] and web fonts from `fonts.bunny.net`.[^2] On December 22, 2026, we measured version 3.9.1 at about 270 KB of compressed script, which unpacks to 1 MB, and 13 KB of compressed styles. Every page with the snippet loads them, whether or not anyone buys.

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

| `loadStrategy` | When the cart loads[^3] |
|---|---|
| Left out | At once. The slowest choice |
| `on-user-interaction` | When the visitor moves the mouse, scrolls, swipes or presses a key, or after 2,750 milliseconds. `timeoutDuration` changes that limit |
| `manual` | When your code calls `window.LoadSnipcart()` |

Speed tests do not touch the page. So with the default limit, a test on a slow connection can still catch the cart loading at 2.75 seconds. Raise the limit if the cart shows up in your results, but remember that anything waiting for `snipcart.ready` waits as well.

If your site has a plain `<script src=".../snipcart.js">` tag and a stylesheet link instead of a loader, it uses the older install. The loader came with version 3.4.0.[^4] Replace both tags with the current snippet. Move any `data-` settings, such as the API key, into `SnipcartSettings`, because the cart reads them from there once that object exists.[^1] The loader creates the `<div id="snipcart">` element if the page has none.[^3]

## The price of waiting

The cart starts listening for clicks on buy buttons only once it is running,[^1] and the loader does not remember earlier clicks. On a phone, a visitor whose first act is to tap **Add to cart** may see nothing happen.

On pages where people buy straight away, load the cart at once and keep the delay everywhere else. On product pages, put this after the snippet, inside `<body>`:

```html
<script>
  window.LoadSnipcart();
</script>
```

The function exists with every strategy, and calling it twice does no harm. Called from the `<head>` it fails, because it adds an element to a `<body>` that does not exist yet, and later calls then do nothing.[^3] We have not run this on a live store.

## The product image in the cart

`data-item-image` is the picture shown in the cart. Snipcart asks you not to point it at a large file.[^5] Use a thumbnail, not the photo from the product page.

## Reserve room for the count and total

Little about Snipcart moves the page. The cart covers it in a fixed layer, so opening it does not push your content down, and its stylesheet has no rules for `snipcart-add-item`, `snipcart-items-count` or `snipcart-total-price`, so it does not resize your buttons.[^2]

One thing does change on its own. Snipcart's example for a cart link uses empty elements for the number of items and the total.[^6] They have no width until the cart starts, and then Snipcart writes the values in.[^1] With delayed loading, that is seconds after the header was drawn, so the links beside them jump.

Put a starting value in the HTML and give both elements a minimum width:

```html
<button class="snipcart-checkout">
  Cart (<span class="snipcart-items-count">0</span>)
  <span class="snipcart-total-price">$0.00</span>
</button>

<style>
  .snipcart-items-count,
  .snipcart-total-price {
    display: inline-block;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .snipcart-items-count { min-width: 2ch; }
  .snipcart-total-price { min-width: 8ch; }
</style>
```

Snipcart replaces the starting text.[^1] Write the zero amount in your own currency format, and size the total for a typical order. We have not run this sample on a live store.

With the side cart, Chrome and Safari on a desktop may show the page getting slightly wider as it opens, because Snipcart hides the page's scrollbar while the cart is showing.[^2] That follows a click, and [CLS](doc:concepts/web-performance/cls) leaves out shifts within 500 milliseconds of one,[^7] so it is unlikely to explain a poor score. If you show no count or total, look at your own images, banners and fonts.
