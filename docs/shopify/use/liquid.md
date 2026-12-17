---
title: Liquid basics
summary: The three parts of Shopify's template language, the objects you will use most, and the mistakes that produce wrong prices and broken scripts.
status: reviewed
checked: 2026-12-16
sources:
  - https://shopify.dev/docs/api/liquid
  - https://shopify.dev/docs/api/liquid/objects/product
  - https://shopify.dev/docs/api/liquid/objects/cart
  - https://shopify.dev/docs/api/liquid/objects/request
  - https://shopify.dev/docs/api/liquid/filters/json
  - https://shopify.dev/docs/api/liquid/filters/money_without_currency
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance
order: 2
---

Liquid is the language in theme files. Shopify runs it on the server and sends plain HTML. By the time a visitor's browser has the page, Liquid is finished, so it cannot react to a click. JavaScript does that.

| Part | Looks like | Does |
|---|---|---|
| Output | `{{ product.title }}` | Prints a value |
| Tag | `{% if product.available %}` | Decides or repeats. Prints nothing itself |
| Filter | `{{ product.title \| upcase }}` | Changes a value before it is printed |

```liquid
{% if product.available %}
  <p>{{ product.price | money }}</p>
{% else %}
  <p>Sold out</p>
{% endif %}

{% for item in cart.items %}
  <p>{{ item.quantity }} × {{ item.product.title | escape }}</p>
{% endfor %}
```

## Objects you will use

| Object | Where | Notes |
|---|---|---|
| `product` | Product pages | `product.selected_or_first_available_variant` is the one being shown |
| `collection` | Collection pages | `collection.products` |
| `cart` | Everywhere | As it was when the page was made. It does not change when a drawer adds an item |
| `customer` | Everywhere | Empty unless the visitor is logged in |
| `request` | Everywhere | `request.page_type`, `request.design_mode` |
| `shop`, `settings` | Everywhere | Store details and theme settings |

Order details are not available to theme code after a purchase, because the theme does not run there.

## Common mistakes

**The price is 100 times too big.** Prices are whole numbers in hundredths: `1999` means 19.99. Use `money` to show one. Use `divided_by: 100.0` for a number, with the `.0`, or the decimals are cut off.

**A script breaks on some products.** A quote in the title ended the string early. Print values into JavaScript with `json` and no quotes of your own: `var title = {{ product.title | json }};`

**A number has a comma in it.** `money` and `money_without_currency` use the store's display format. They are for people, not for code.

**The wrong currency.** In stores that sell in several currencies, `cart.currency.iso_code` is the customer's currency and `shop.currency` is the store's. `cart.total_price` is in the customer's.

**Nothing prints.** A missing object prints nothing and gives no error. Check that the object exists on that page type.

**The page is slow.** Loops inside loops over products and variants are the most common cause of a slow server response. See [slow pages](doc:shopify/troubleshoot/slow-loading).

Liquid in notification emails, packing slips and Shopify Flow uses different objects. Code copied from a theme often prints nothing there.
