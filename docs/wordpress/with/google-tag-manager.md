---
title: 'Google Tag Manager on WordPress'
summary: 'Site Kit only places the container. GTM4WP also fills the data layer, which brings its own risks with caching and personal data.'
status: proven
checked: 2026-12-22
sources:
  - url: https://sitekit.withgoogle.com/documentation/supported-services/tag-manager/
    quotes:
      - 'Container: This setting lets you select your preferred Tag Manager container.'
      - 'Let Site Kit place code on your site: This toggle lets you choose if you want Site Kit to place the necessary Tag Manager code on your site.'
      - 'some page views may be counted twice'
      - 'Site Kit sends events such as purchase, add_to_cart, submit_lead_form and contact for supported plugins'
      - 'such as Google Ads or Meta tags, which may then count conversions twice'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/readme.txt
    quotes:
      - 'Multiple containers are also supported'
      - '**PHP 8.0 and WordPress 6.3 are required to use this plugin.**'
      - 'Go to Settings / Google Tag Manager and enter your Google Tag Manager container ID'
      - 'You can set which user roles need to be excluded from tracking'
      - 'The container can be limited to production environments only'
      - 'Easy Digital Downloads (EDD 3.0+, beta): the same GA4 e-commerce events'
      - 'Contact Form 7: fire an event when a form is submitted with any result'
      - 'Implementation of [GA4 E-commerce]'
      - 'Any visitor specific value written into the data layer would therefore leak to other visitors'
      - '(experimental, off by default)'
      - 'PayPal and some other 3rd party payment gateways do not redirect users back to your website after a successful transaction by default.'
      - '"Custom order received (thank-you) page" fires the purchase event on a bespoke confirmation page'
      - 'stays on the page on WordPress 7.2, whose new HTML filter would have removed it'
      - 'missed purchase event on the next page the customer views in the same browser session'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Modules/Tag_Manager/Web_Tag.php
    quotes:
      - 'add_action( ''wp_body_open'', $render_no_js, -9999 );'
      - '// For non-AMP (as fallback).'
      - 'add_action( ''wp_footer'', $render_no_js );'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Modules/Tag_Manager.php
    quotes:
      - '$tag->use_guard( new Tag_Environment_Type_Guard() );'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Modules/Container/AdminSchema.php
    quotes:
      - '@author Thomas Geiger'
      - 'default_value: (string) GTM4WP_PLACEMENT_FOOTER,'
      - 'Footer of the page (compatible with all WP themes, no Search Console verification)'
      - 'Automatically after the opening body tag (theme must support wp_body_open)'
      - 'removes both parts of the container code but leaves data layer codes working'
      - 'Only output the container on production environments'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Tags/Guards/Tag_Environment_Type_Guard.php
    quotes:
      - 'in_array( wp_get_environment_type(), $allowed_environments, true )'
      - 'array( ''production'' )'
      - '''googlesitekit_allowed_tag_environment_types'','
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/load.php
    quotes:
      - 'If not set, the type defaults to ''production''.'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Modules/VisitorData/AdminSchema.php
    quotes:
      - 'Fire the tags that read them on the gtm4wp.visitorData, gtm4wp.customerData and gtm4wp.cartData events.'
---

Two plugins are worth considering. Use one, not both. The details were read from Site Kit 1.194.0 and GTM4WP 2.1.2.

| | Site Kit by Google | GTM4WP |
|---|---|---|
| Made by | Google | Thomas Geiger, independent [^5] |
| Places the container | Yes [^1] | Yes, several if needed [^2] |
| Fills the data layer | No, it only prints the container [^3] | Page, author, category, login state and more [^2] |
| Shop events | From its [Analytics module](doc:wordpress/with/google-analytics#events-it-sends) only | GA4 ecommerce for WooCommerce, and in beta for Easy Digital Downloads [^2] |
| Form events | The same | Contact Form 7 [^2] |
| Skips chosen user roles | No setting for the container [^1] | Yes [^2] |
| Limits itself to production | Yes, unless code changes it [^4][^6] | Optional [^5] |

Choose GTM4WP if your tags need to know anything about the page or the order. It needs PHP 8.0 and WordPress 6.3. Its settings are under **Settings → Google Tag Manager**.[^2]

## The container is missing on staging

Site Kit prints the container only where WordPress reports its environment type as production.[^6] On a staging copy whose host sets `WP_ENVIRONMENT_TYPE` to something else, the tag is absent and nothing is broken. The opposite case is worse: a copy that does not set the type counts as production,[^7] so it sends test traffic to your live container. Set the type on every copy. GTM4WP behaves the same once you turn on **Only output the container on production environments**.[^5]

## The second half of the container

The fallback snippet belongs just after `<body>`, where the theme must call `wp_body_open`. Site Kit falls back to the footer if the theme does not.[^3] GTM4WP puts it in the footer by default. If your theme supports the hook, set **Container code placement** to *Automatically after the opening body tag*. Do not choose *Off*, which removes both halves of the container.[^5] The plugin's own readme still tells you to set a "compatibility mode" to off. The setting no longer has that name, and *Off* now means something else.

The position matters to visitors without JavaScript, and to sites that prove ownership to Search Console through Tag Manager. That check does not work from the footer.[^5] On WordPress 7.2, use GTM4WP 2.1.0 or later: a new HTML filter in WordPress removes the fallback that older versions print.[^2]

## Cached pages can leak visitor data

GTM4WP can write the visitor's login state, role, email address and cart into the page. A page cache then stores that HTML and gives it to other people.[^2]

- Leave the user and customer variables off unless a tag uses them.
- If you need them behind a page cache, turn on the **cache-safe data layer**. The plugin marks it experimental, and it is off by default.[^2] The values then arrive later, so move the tags that read them to the `gtm4wp.visitorData`, `gtm4wp.customerData` and `gtm4wp.cartData` events.[^8]

## Missing purchases

The purchase event fires on the order-received page. The plugin's author names two ways to lose it:[^2]

- The payment provider does not return the customer to your site. Turn on auto-return in the gateway.
- A plugin replaces the thank-you page without the usual WooCommerce hooks. GTM4WP has a setting for a custom thank-you page, and **Reliable purchase tracking** sends a missed purchase on the next page the customer opens in the same session.

## Duplicate tags

If Site Kit's Analytics is connected and the container also has a Google tag for the same property, some page views can be counted twice. Site Kit's plugin conversion tracking also sends `purchase` and `add_to_cart`, which can set off Ads or Meta tags that listen for the same names.[^1] See [Google Analytics on WordPress](doc:wordpress/with/google-analytics#where-double-counting-comes-from).
