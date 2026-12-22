---
title: Common problems
summary: Checkouts refused because Snipcart could not check the product, carts that never finish loading, and settings that vanish when a store goes live.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.snipcart.com/v3/setup/order-validation
    quotes:
      - "If a single one fails, the payment is refused and no order is created."
      - "The item's name, description and image are not compared"
      - "Every crawl is a plain GET from our servers, with no cookies and no authentication"
      - "User-Agent: Snipcart/1.0"
      - "They can't be used at all while that field is empty"
      - "Anything else has to be listed explicitly."
      - "a www. prefix is ignored on both sides"
      - "we follow a single redirect hop"
      - "Changing item attributes from JavaScript once the item is in the cart causes a mismatch."
      - "when Snipcart makes the request to the URL, if your response Content-Type header is application/json, we'll use our JSON validator"
      - "It only needs to contain the fields that are required or that change the price."
      - "turns price validation off for your whole store, and nothing in your dashboard will tell you"
  - url: https://support.snipcart.com/t/order-couldnt-be-processed-price-of-products-in-the-cart-may-have-changed/16
    quotes:
      - "You will find more information on the product causing the error in de developer logs"
      - "If you are creating the buttons dynamically, the crawler will not work since it doesn’t execute javascript."
      - "I am using Cloudflare to serve my site and it thought SnipCart was a bot and was blocking access."
  - url: https://support.snipcart.com/t/checkout-error-no-products-validated-by-crawler/3585
    quotes:
      - "Reason: 'domain-crawling-failed'"
      - "In my case was the hosting service blocking Snipcart’s crawler."
  - url: https://support.snipcart.com/t/resolving-checkout-validation-issues-due-to-netlify-prerendering/3527
    quotes:
      - "please disable the prerendering service on your Netlify account"
  - url: https://support.snipcart.com/t/checkout-always-fails/3568
    quotes:
      - "we will send you the possible list of our IP’s used by our crawler"
  - url: https://docs.snipcart.com/v3/release-notes
    quotes:
      - "December 17, 2026"
      - "December 15, 2026"
      - "Breaking: custom field options that lower the price must be declared in the crawled product definition, or the order is refused"
      - 'Breaking: customer account endpoints return a 403 with the public API key when "Allow Guests only" is enabled'
  - url: https://support.snipcart.com/t/infinite-load-for-were-preparing-your-cart-after-moving-back-to-live-mode/3476
    quotes:
      - "you configured your Snipcart currency to AUD but did not enabled this currency in your dashboard, which is preventing the cart from being initialized properly"
      - "Make sure to apply the change in both modes (Live and Test)."
  - url: https://support.snipcart.com/t/couple-issues-with-astro/3597
    quotes:
      - "This appear when i navigate to a different page on my web and after that, the snipcart cart button is broken"
      - "Reason: 'product-crawling-failed'"
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.js
    quotes:
      - "The #snipcart div was removed from the document. This may happen when a frontend library is used to render the div."
  - url: https://docs.snipcart.com/v3/testing/environment
    quotes:
      - "configurations or changes applied in one environment do not carry over to the other"
  - url: https://docs.snipcart.com/v3/testing/going-live
    quotes:
      - "Discount settings won't get imported and would need a manual import."
      - "You can find that button under Account → Profile in Live mode."
      - "Know that doing so might override previously configured Live mode settings."
  - url: https://docs.snipcart.com/v3/setup/installation
    quotes:
      - "This will ensure there won’t be any breaking changes when a new cart version is released."
  - url: https://support.snipcart.com/t/overrides-to-components-are-not-applied/44
    quotes:
      - "the overridden component content isn’t wrapped in a root element"
  - url: https://support.snipcart.com/t/cors-error-when-trying-to-load-a-localization-file/31
    quotes:
      - "This error does not affect how Snipcart works and is simply a failed HTTP request."
      - "When trying to load en-CA.json, for example, if it does not exist, we will try to load en.json instead."
  - url: https://docs.snipcart.com/v3/dashboard/account-configuration
    quotes:
      - "Whether you’re integrating Snipcart or running into post-development issues, the logs in this section will help you debug your application."
  - url: https://docs.snipcart.com/v3/dashboard/store-configuration
    quotes:
      - "This section allows you to enable the countries and currencies you want your store to support."
order: 1
---

## Checkout refuses the order

The shopper sees a message that the order could not be processed or that prices may have changed. Before it takes a payment, Snipcart fetches the page in each item's `data-item-url` and compares it with the cart. One failed item stops the whole order.[^1]

Open the **Developer logs** in the account area of the dashboard,[^15] or the browser console. Both name the product.[^2] The reason tells you where to look:

- **`domain-crawling-failed`**: Snipcart could not reach your site.[^3]
- **`product-crawling-failed`**: it reached the page, but the product was missing or different.[^8]

### Snipcart cannot reach the page

The request comes from a server, without cookies or a login.[^1] So a password, a staging lock or bot protection stops it, while the page looks fine to you. Store owners on the forum have traced sudden failures to Cloudflare[^2] and to their hosting company.[^3] Allow the user agent `Snipcart/1.0`,[^1] or ask Snipcart support for the crawler's IP addresses.[^5]

Then check the address:[^1]

- A relative `data-item-url` such as `/products/1` needs a default domain under **[[fact:snipcart#domains_path]]**. If that is empty, the order fails.
- Every other domain or subdomain must be listed there too. `www` does not count as a different one.
- Snipcart follows one redirect. A chain, such as http to https and then to a trailing slash, can fail.

### Snipcart reaches the page but not the product

The crawler does not run JavaScript.[^2] View the page's source, not the inspector, and search for the `data-item-id`. If it is missing, render the button on the server or use the JSON method below.

- **Netlify:** its prerendering gave the crawler a different page from the one shoppers got. Snipcart's advice is to turn it off.[^4]
- **Options that lower the price:** since December 17, 2026, each one must be declared with its price modifier in the page Snipcart fetches.[^6] A store that worked before can break on this.
- **Price or options changed by script:** a change after the item is in the cart causes a mismatch.[^1]

Name, description and image are not compared,[^1] so they are never the cause.

### Use JSON when the page cannot be read

Point `data-item-url` at an address that returns the product as `application/json`. Snipcart switches to it by itself.[^1]

```json
{ "id": "20", "price": 50.00, "customFields": [], "url": "https://example.com/products/1.json" }
```

An empty `customFields` is right only if no option is required or changes the price. List the ones that do.[^1]

Never return `"valid": true` as a quick fix. It skips every check for the item. If your server sends it for all requests, price validation is off for the whole store, and the dashboard does not warn you.[^1] Anyone could then pay whatever they like.

## The cart never finishes loading

If it hangs on "We're preparing your cart", compare the `currency` in your snippet with the currencies enabled in the dashboard under **Regional settings**.[^16] A currency that is not enabled stops the cart from starting. Add it in Test and in Live mode.[^7]

## The cart stops working after the visitor changes page

This happens on sites that swap pages without reloading, for example with Astro's page transitions.[^8] The console says "The #snipcart div was removed from the document".[^9] Keep that element outside the part of the page your framework replaces, so it is created only once. If you cannot, turn off the transitions.

## Settings are missing in Live mode

Test and Live are separate stores, and nothing carries over by itself.[^10] In Live mode, open **Account → Profile** and use **Import settings from Test mode**. It may overwrite Live settings you already made, and it leaves out discounts, which you have to create again.[^11]

## Other faults

| What you see | Why |
|---|---|
| Your custom template is ignored | Each override needs a single root element around its content[^13] |
| Your custom styles broke without a change on your side | Without a `version` in the snippet you always get the latest cart. Set one to stay on it[^12] |
| Shoppers' accounts return 403 | Since December 15, 2026, **Allow Guests only** also blocks account calls made with the public key[^6] |
| A CORS error for a file such as `en-CA.json` | That translation does not exist. The cart uses `en.json` instead and still works, according to Snipcart staff[^14] |
| A buy button does nothing on the first click | The cart [had not loaded yet](doc:snipcart/troubleshoot/slow-loading#the-price-of-waiting) |

If orders are fine and only the reports are wrong, see [Google Analytics on Snipcart](doc:snipcart/with/google-analytics).
