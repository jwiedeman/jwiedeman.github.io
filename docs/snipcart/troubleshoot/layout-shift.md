---
title: Layout shift
summary: The cart opens over the page and moves nothing. What can shift is the item count and total in your header, which stay empty until the cart loads.
status: proven
checked: 2026-12-22
sources:
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.css
    quotes:
      - ".snipcart-modal__container{position:fixed;top:0;left:0;width:100%;height:100%"
      - ".snipcart-cart--opened{overflow:hidden}.snipcart-sidecart--opened::-webkit-scrollbar{width:0}"
  - url: https://docs.snipcart.com/v3/setup/cart-summary
    quotes:
      - "by adding snipcart-items-count or snipcart-total-price class on an HTML element"
      - '<span class="snipcart-items-count"></span>'
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.js
    quotes:
      - 'Array.from(this.document.querySelectorAll("."+r));o<a.length;o++)a[o].innerHTML=i'
      - 'document.documentElement.classList.add(e)'
  - url: https://web.dev/articles/cls
    quotes:
      - "Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations."
order: 4
---

The cart covers the page in a fixed layer,[^1] so opening it does not push your content down. Its stylesheet has no rules for `snipcart-add-item`, `snipcart-items-count` or `snipcart-total-price`, so it does not restyle your buttons either.[^1] We checked version 3.9.1 on December 22, 2026.

## Reserve room for the count and total

One thing does change on its own. Snipcart's example for a cart link uses empty elements for the number of items and the total.[^2] They have no width until the cart starts, and then Snipcart writes the values in.[^3] With the [delayed loading](doc:snipcart/troubleshoot/slow-loading) in the standard snippet, that is seconds after the header was drawn, so the links beside them jump.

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

Snipcart replaces the starting text.[^3] Write the zero amount in your own currency format, and size the total for a typical order. We have not run this sample on a live store.

## The page widens when the side cart opens

With the side cart, Chrome and Safari on a desktop may show the page getting slightly wider as it opens. Snipcart hides the page's scrollbar while the cart is showing.[^1] It looks odd, but it follows a click, and [CLS](doc:concepts/web-performance/cls) leaves out shifts within 500 milliseconds of one.[^4] It is unlikely to be the cause of a poor score.

If the score is poor and you show no count or total, look at your own images, banners and fonts.
