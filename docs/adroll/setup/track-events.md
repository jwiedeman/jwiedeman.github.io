---
title: Track conversions and events
summary: Mark an audience as a conversion audience, then fill it either by URL rules or by calling adroll.track("purchase", ...) with the order value and ID.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.adroll.com/hc/en-us/articles/212628728-Conversions-Audiences
    quotes:
      - "check the box that reads This is a conversion audience"
      - "They are prefixed by the dollar sign ($) for easy identification."
      - "we will automatically create a purchase conversion audience for you, for example $ Shopify Checkout"
      - "The most common use case is to exclude this audience from general retargeting campaigns"
  - url: https://help.adroll.com/hc/en-us/articles/360045120371-User-Event-Audience
    quotes:
      - "Navigate to Audiences > Website Audiences."
      - "Click New Audience."
      - "From the Audience Type dropdown, select User Event."
      - "In the Matches field, enter a specific URL pattern."
      - "Set the audience duration under How long to keep a person in this audience?"
      - "you need to have the v2 AdRoll Pixel installed"
      - "Event JS Match audience if you’d like to add visitors to specific audiences based on arbitrary criteria"
      - "using either the AdRoll Pixel or Server-to-Server (S2S) events"
  - url: https://help.adroll.com/hc/en-us/articles/212629938-Enhanced-Conversion-Tracking
    quotes:
      - "Your AdRoll Pixel is an easy way to set up basic conversion tracking through URL-based rules."
      - "it will only be applied to events where the incoming conversion_value is null or non-numeric (invalid)"
      - "US Dollars (USD), Euro (EUR), British Pound Sterling (GBP), Australian Dollars (AUD), and Japanese Yen (JPY)"
      - "revenue tracked will be converted to your default currency setting based on daily exchange rates"
      - "If no currency code is specified, reporting defaults to USD."
      - "anything below $1 will be printed as $0"
      - "In the HTML of your success page, add additional JavaScript below your AdRoll Pixel."
  - url: https://gist.github.com/dennismarlowe/090c96c6629d5ca2056a8394cc060c79
    quotes:
      - 'adroll.track("purchase", {'
      - '"conversion_value": "1500.00"'
      - '"order_id": "123"'
  - url: https://plugins.svn.wordpress.org/adroll-for-woocommerce-stores-dev/trunk/adroll-for-woocommerce.php
    quotes:
      - "This is needed to reduce the possibility of tracking the same order more than once."
      - "update_post_meta($this->order_id, 'adroll_pixel_'.$order->get_order_number(),1);"
  - url: https://apidocs.nextroll.com/guides/product-feed-setup.html
    quotes:
      - "Product feeds must be a public URL that we can periodically crawl."
      - "The feed can be in any of the following formats: CSV, JSON, or XML."
      - "When users browse your site, you must tell us which products they are viewing and what actions they perform."
      - "Check the match rate of your product page views to products in your feed"
      - "If you're intending to implement a single feed, please contact your account manager for assistance."
      - "If your product feed uses the Google Products Feed (aka Google Base) format"
  - url: https://apidocs.nextroll.com/guides/pixel-javascript-api.html
    quotes:
      - 'adroll.track("addToCart", {'
      - "Use consistent product identifiers across all events."
  - url: https://help.adroll.com/hc/en-us/articles/212675687-Connect-AdRoll-to-your-Site-Install-the-Pixel-with-GTM
    quotes:
      - "Paste the snippet in the GTM Custom HTML tag"
      - "DOM Elements, Javascript Variables, and DataLayer Variables"
  - url: https://raw.githubusercontent.com/AdRoll/gtm-smart-pixel/HEAD/template.tpl
    quotes:
      - "// V2 pixel default snippet includes a 'pageView'"
      - 'adroll.track("pageView");'
order: 3
---

To count conversions, select **This is a conversion audience** when you create an audience. AdRoll puts a `$` before its name. If you use a shop integration, look for the purchase audience it already created, such as `$ Shopify Checkout`.[^1]

The same audience does a second job. Exclude it from retargeting campaigns, so that people who just bought stop seeing "buy now" ads.[^1]

## Pick an audience type

Choose the rule based on what proves the action happened. A confirmation page with its own URL can use a URL-based conversion rule.[^3] If the URL stays the same after a purchase, use a **User Event** audience.[^2]

1. Open **Audiences → Website Audiences → New Audience**.[^2]
2. Under **Audience Type**, select **User Event**. Choose the [standard event](doc:adroll/reference/events) for the action.[^2]
3. If the same event fires on several pages and only one should qualify, enter its URL pattern in **Matches**.[^2]
4. Check **This is a conversion audience** for a business goal.[^1]
5. Under **How long to keep a person in this audience?**, set the duration,[^2] from [[fact:adroll#audience_duration]].

A User Event audience can receive events from the v2 pixel or the [server API](doc:adroll/setup/server-side). For custom conditions outside the standard list, AdRoll directs pixel users to **Event JS Match**.[^2]

## Send the order value

A URL rule records that a purchase happened, not what it was worth. To report revenue, call `track` on the confirmation page, below the pixel:[^3]

```html
<script type="text/javascript">
  adroll.track("purchase", {
    "order_id": "ORDER-12345",
    "currency": "USD",
    "conversion_value": "49.90",
    "products": [
      {"product_id": "SKU-1", "product_group": "shoes", "quantity": 1, "price": "49.90", "category": "shoes"}
    ]
  });
</script>
```

Adapted from the sample embedded in AdRoll's help page;[^4] we have not run it. Fill it from your shop's order data.

- **Default value.** If the audience has one, AdRoll uses it only when `conversion_value` is missing or not a number. AdRoll suggests leaving it empty if you send real values, because a default hides broken ones.[^3]
- **Currency.** Without a code, revenue is reported as USD. Reports can be in USD, EUR, GBP, AUD or JPY, and other currencies are converted at daily rates.[^3]
- **Small tests.** Anything under $1 shows as $0, so test with an order worth more than that.[^3]

## Stop duplicate orders

AdRoll's documentation does not say that a repeated `order_id` is ignored, so assume a reloaded confirmation page counts again. AdRoll's own WooCommerce plugin guards against this in the shop: it marks each order the first time its confirmation page is shown and does not report it as a purchase on later views.[^5] Do the same if you write the code yourself, and never add it on top of a shop integration.

## Tag Manager

Put the call in a Custom HTML tag,[^8] fire it on your purchase trigger and fill in the values from data layer variables. AdRoll's Smart Pixel template does not do this for you: the only event it sends is a page view.[^9]

## Dynamic ads

Ads that show the products a person looked at need two things: a feed, and product IDs from the pixel.[^6]

The feed is a public URL in CSV, JSON or XML that AdRoll fetches on a schedule. Through the API, a feed in Google's format can be configured automatically. For a single feed, AdRoll says to ask your account manager.[^6] On the site, send `product_id` and `product_group` with the page view, the cart event and the purchase, and use the same IDs throughout.[^7] If the IDs differ from those in the feed, AdRoll cannot connect a visit to a product. Check the product feed match rate to find discrepancies.[^6]
