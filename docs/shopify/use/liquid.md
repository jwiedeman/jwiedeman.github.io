---
title: Liquid basics
summary: The three parts of Shopify's template language, the objects you will use most, and the mistakes that produce wrong prices and broken scripts.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/api/liquid
    quotes:
      - "Liquid tags are used to define logic that tells templates what to do"
      - "Liquid filters modify the output of variables and objects"
      - "Double curly brace delimiters denote an output"
      - "Shopify also uses slightly different versions of Liquid to render dynamic content for the following features"
      - "Packing slip templates"
      - "the product object in a product template"
      - "Globally: Available in any Liquid file, excluding Liquid asset files"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance
    quotes:
      - "Shopify renders Liquid templates server-side on every page request"
      - "The most common cause of high TTFB"
  - url: https://shopify.dev/docs/api/liquid/objects/product
    quotes:
      - "The currently selected or first available variant of the product"
      - "The lowest price of any variants of the product in the currency's subunit"
      - "For currencies without subunits, such as JPY and KRW, tenths and hundredths of a unit are appended. For example, 1000 Japanese yen is output as 100000"
      - "Use money filters to output a formatted price"
  - url: https://shopify.dev/docs/api/liquid/objects/customer
    quotes:
      - "if the customer isn't logged into their account, the customer object returns nil"
  - url: https://shopify.dev/docs/api/liquid/objects/request
    quotes:
      - "Returns true if the request is being made from within the theme editor"
      - "The type of page being requested"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "Checkout pages don't use theme layouts"
  - url: https://shopify.dev/docs/api/liquid/filters/divided_by
    quotes:
      - "if you divide by an integer, the result will be an integer, and if you divide by a float, the result will be a float"
  - url: https://shopify.dev/docs/api/liquid/filters/json
    quotes:
      - "you don't need to wrap it in quotes because the json filter includes them"
      - "The json filter also escapes any quotes inside the output"
  - url: https://shopify.dev/docs/api/liquid/filters/money_without_currency
    quotes:
      - "Formats a given price based on the store's HTML without currency setting, without the currency symbol"
  - url: https://shopify.dev/docs/api/liquid/objects/cart
    quotes:
      - "If the store uses multi-currency, then this is the same as the customer's local (presentment) currency"
      - "The total price of all of the items in the cart in the currency's subunit, after discounts have been applied. The value is output in the customer's local (presentment) currency"
  - url: https://shopify.dev/docs/api/liquid/objects/shop
    quotes:
      - "The currency of the store"
  - url: https://shopify.dev/docs/api/liquid/basics
    quotes:
      - "Tags or outputs that return nil don't print anything to the page"
  - url: https://shopify.dev/docs/api/liquid/tags/for
    quotes:
      - "You can do a maximum of 50 iterations with a for loop"
      - "If you need to iterate over more than 50 items, then use the paginate tag"
  - url: https://shopify.dev/docs/api/liquid/filters/money
    quotes:
      - "Formats a given price based on the store's HTML without currency setting"
order: 2
---

Liquid is the language in theme files. Shopify runs it on the server for every page request[^2] and sends HTML. By the time a visitor's browser has the page, Liquid is finished, so it cannot react to a click. JavaScript does that.

Everything in Liquid is one of three parts:[^1]

| Part | Looks like | Does |
|---|---|---|
| Output | `{{ product.title }}` | Prints a value |
| Tag | `{% if product.available %}` | Decides or repeats |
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

Some objects exist everywhere, others only in a matching template.[^1]

| Object | Where | Notes |
|---|---|---|
| `product` | Product templates | `product.selected_or_first_available_variant` is the one being shown[^3] |
| `collection` | Collection templates | `collection.products` |
| `cart` | Everywhere | As it was when the page was made. It does not change when a drawer adds an item |
| `customer` | Everywhere | Empty unless the visitor is logged in[^4] |
| `request` | Everywhere | `request.page_type`, and `request.design_mode`, which is true in the theme editor[^5] |
| `shop`, `settings` | Everywhere | Store details and theme settings |

Checkout does not use the theme,[^6] so theme code never sees a completed purchase. Use a [pixel](doc:shopify/reference/events) for that.

## Common mistakes

**The price is 100 times too big.** Liquid prices are whole numbers in the currency's smallest unit, so `1999` means 19.99. Use `money` to display one.[^3] For a numeric value in a [theme script](doc:shopify/setup/data-layer#print-data-for-a-theme-script), use `divided_by: 100.0`. Dividing by the integer `100` drops any fractional part.[^7]

| Liquid price | Currency | Dividing by 100 | Dividing by 100.0 |
|---|---|---:|---:|
| `1999` | USD | 19 | 19.99 |
| `2000` | USD | 20 | 20 |
| `100000` | JPY | 1000 | 1000 |

Test at least one price ending in cents. A $20 product would hide the integer division bug. Shopify adds two zeros to Liquid amounts even for currencies without cents, which explains the yen example.[^3]

**A script breaks on some products.** A quote in the title ended the string early. Print values into JavaScript with `json`, which adds and escapes the quotes itself:[^8] `var title = {{ product.title | json }};`

**A number has a comma in it.** `money` and `money_without_currency` follow the store's display format.[^9][^14] They are for people, not for code.

**The wrong currency.** In stores that sell in several currencies, `cart.currency` and `cart.total_price` are in the customer's currency.[^10] `shop.currency` is the store's.[^11]

**A loop stops at 50.** A `for` loop runs at most 50 times. For more, wrap it in `paginate`.[^13]

**Nothing prints.** A missing value prints nothing and gives no error.[^12] Check that the object exists on that page type.

**The page is slow.** Loops inside loops over products and variants are the most common cause of a slow server response.[^2] See [slow pages](doc:shopify/troubleshoot/slow-loading#liquid).

Notification emails, packing slips and Shopify Flow each use a slightly different version of Liquid,[^1] so do not expect code copied from a theme to work there.
