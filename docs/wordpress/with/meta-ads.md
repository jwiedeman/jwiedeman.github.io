---
title: 'Meta Ads on WordPress'
summary: 'What Meta''s official WordPress plugin sends, which events it skips for staff, and why it stands aside when the WooCommerce plugin is active.'
status: proven
checked: 2026-12-22
sources:
  - url: https://wordpress.org/plugins/official-facebook-pixel/
    quotes:
      - 'Meta pixel for WordPress'
      - 'It also includes support for the Conversions API.'
  - url: https://wordpress.org/plugins/facebook-for-woocommerce/
    quotes:
      - 'This is the official Meta for WooCommerce plugin that connects your WooCommerce website to Facebook, Instagram and WhatsApp.'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/integration/class-facebookwordpresswoocommerce.php
    quotes:
      - 'if ( ! self::isFacebookForWooCommerceActive() ) {'
      - '''facebook-for-woocommerce/facebook-for-woocommerce.php'','
      - 'if ( FacebookPluginUtils::is_internal_user() ) {'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/main/docs/hold-release-signals-complianz.md
    quotes:
      - 'Both Meta plugins share `window.fbwcsignal` and the state cookie; running both is not supported by this example.'
      - 'Hold/Release Signals does not provide a consent banner or determine whether permission is required.'
      - 'disable the automatic **Official Facebook Pixel** integration'
      - 'wp-content/mu-plugins/meta-complianz-signals.php'
      - 'pages that use this example must be excluded from full-page caching'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/core/class-facebookwordpresspixelinjection.php
    quotes:
      - 'echo FacebookPixel::get_pixel_page_view_code();'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/core/class-facebookpluginconfig.php
    quotes:
      - '''CALDERA_FORM'' => ''FacebookWordpressCalderaForm'','
      - '''WP_E_COMMERCE'' => ''FacebookWordpressWPECommerce'','
      - '''CONTACT_FORM_7'' => ''FacebookWordpressContactForm7'','
      - '''EASY_DIGITAL_DOWNLOAD'' => ''FacebookWordpressEasyDigitalDownloads'','
      - '''FORMIDABLE_FORM'' => ''FacebookWordpressFormidableForm'','
      - '''MAILCHIMP_FOR_WP'' => ''FacebookWordpressMailchimpForWp'','
      - '''NINJA_FORMS'' => ''FacebookWordpressNinjaForms'','
      - '''WP_FORMS'' => ''FacebookWordpressWPForms'','
      - '''WOOCOMMERCE'' => ''FacebookWordpressWooCommerce'','
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/core/class-servereventfactory.php
    quotes:
      - '->setEventId( EventIdGenerator::guidv4() )'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/core/class-pixelrenderer.php
    quotes:
      - 'const EVENT_ID = ''eventID'';'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/core/class-facebookpluginutils.php
    quotes:
      - 'return current_user_can( ''edit_posts'' ) || current_user_can( ''upload_files'' );'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/integration/class-facebookwordpresscontactform7.php
    quotes:
      - 'If the user is an internal user or the form submission failed, * the event is not tracked.'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/main/docs/hold-release-signals-cookieyes.md
    quotes:
      - 'exclude `facebook-signal`, `FacebookSignal` and the Meta pixel for WordPress event scripts from CookieYes script blocking'
      - 'so eligible current-page events can be kept temporarily in memory'
      - 'pages that use this example must be excluded from full-page caching'
      - 'wp-content/mu-plugins/meta-cookieyes-signals.php'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/readme.txt
    quotes:
      - 'Tested up to: 7.0.2'
      - '= 5.2.2 - 2026-07-23 ='
---

Meta publishes two plugins. Which one you need depends on whether you run a shop.

| Site | Plugin |
|---|---|
| No WooCommerce | **Meta pixel for WordPress** [^1] (folder name `official-facebook-pixel`) |
| WooCommerce | **Meta for WooCommerce** [^2] (`facebook-for-woocommerce`) |

With both active, Meta pixel for WordPress turns off its own WooCommerce events.[^3] The two also share a browser variable and a cookie, and Meta's consent guide does not support running them together.[^4] Use one.

## What Meta pixel for WordPress sends

It adds the pixel with `PageView`,[^5] and has integrations for Contact Form 7, WPForms, Ninja Forms, Formidable Forms, Caldera Forms, Mailchimp for WordPress, Easy Digital Downloads, WP eCommerce and WooCommerce.[^6] The list is from version 5.2.2. These events can go out from both the browser and the server, through the Conversions API.[^1]

Each event gets a generated ID,[^7] which the browser copy carries as `eventID`,[^8] so Meta can match the two. If you add a second pixel through Tag Manager or a theme, its events do not share that ID and are counted again.

A form plugin that is not on the list sends nothing. Track it yourself through [the pixel](doc:meta-ads/setup/install) or Tag Manager.

## Testing as an administrator misleads you

The plugin treats anyone who can edit posts or upload files as internal.[^9] For them `PageView` still fires, but form [^10] and shop [^3] events do **not**. The result looks like a broken integration. Log out, or use a private window, before you test a form.

## Consent

The plugin does not show a consent banner.[^4] It can hold its events until a consent tool releases them, and its code repository has guides for Complianz [^4] and CookieYes.[^11] That route needs a small must-use plugin, and both guides require you to leave the pages out of the page cache. PHP decides on each request whether to hold, so a cached first visit can start sending without consent.[^4][^11]

Do not let the consent tool block the plugin's scripts as well. The plugin has to load while it is on hold, because it keeps the events of the current page in memory until permission arrives.[^11] With Complianz, turn off its automatic **Official Facebook Pixel** integration.[^4]

## Before a WordPress upgrade

The latest release, 5.2.2 from July 2026, says it was tested up to WordPress 7.0.[^12] That does not mean it fails on 7.1 or 7.2, but try the upgrade on a copy and send a test form first.
