---
title: Google Tag Manager on WordPress
summary: Site Kit only places the container. GTM4WP also fills the data layer, which brings its own risks with caching and personal data.
status: reviewed
checked: 2026-12-16
sources:
  - https://wordpress.org/plugins/duracelltomi-google-tag-manager/
  - https://github.com/duracelltomi/gtm4wp
  - https://sitekit.withgoogle.com/documentation/supported-services/tag-manager/
---

Two plugins are worth considering. Use one, not both.

| | Site Kit by Google | GTM4WP |
|---|---|---|
| Made by | Google | Independent developer |
| Places the container | Yes | Yes, several if needed |
| Fills the data layer | No | Page, author, category, login state and more |
| Shop events | No data layer events | GA4 ecommerce for WooCommerce and Easy Digital Downloads |
| Form events | No data layer events | Contact Form 7 |
| Skips chosen user roles | No setting for the container | Yes |
| Limits itself to production | No | Yes, using `WP_ENVIRONMENT_TYPE` |

Choose GTM4WP if your tags need to know anything about the page or the order. It needs PHP 8.0 and WordPress 6.3. Its settings are under **Settings → Google Tag Manager**.

## The second half of the container

The fallback snippet belongs just after `<body>`, where the theme must call `wp_body_open`. Site Kit falls back to the footer if the theme does not. In GTM4WP, set the compatibility mode to *off* for a theme that supports it, or choose *Footer*. The position only affects visitors without JavaScript.

## Cached pages can leak visitor data

GTM4WP can write the visitor's login state, role, email address and cart into the page. A page cache then stores that HTML and gives it to other people.

- Leave the user and customer variables off unless a tag uses them.
- If you need them behind a page cache, turn on the **cache-safe data layer**. It sends those values separately in the browser. The plugin marks it experimental, and it is off by default.

## Missing purchases

The purchase event fires on the order-received page. It is lost when:

- the payment provider does not return the customer to your site. Turn on auto-return in the gateway.
- a plugin replaces the thank-you page without the usual WooCommerce hooks. GTM4WP has a setting for a custom thank-you page, and **Reliable purchase tracking** sends a missed purchase on the next page the customer opens.

## Duplicate tags

If Site Kit's Analytics is connected and the container also has a Google tag for the same property, some page views can be counted twice. Site Kit's plugin conversion tracking also pushes `purchase` and `add_to_cart`, which can set off Ads or Meta tags that listen for the same names. See [Google Analytics on WordPress](doc:wordpress/with/google-analytics).
