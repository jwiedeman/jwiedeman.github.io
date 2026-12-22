---
title: Events not firing
summary: Check that the plugin is active for this store, that the theme prints the head zone, and whether the event is one that the server sends instead of the browser.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/EventConsumer.cs
    quotes:
      - '//we use HTTP requests to notify GA about new orders (only when they are paid)'
      - 'Google Analytics. Error processing order from server side'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Services/FacebookPixelService.cs
    quotes:
      - '//prepare script and store it into the session data, we use this later'
      - '//don''t display Pixel for users who not accepted Cookie Consent'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/wwwroot/js/public.ajaxcart.js
    quotes:
      - '//add a product to the cart/wishlist from the catalog pages'
      - '//add a product to the cart/wishlist from the product details page'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/GoogleAnalyticsPlugin.cs
    quotes:
      - 'GoogleId = "G-XXXXXXXXXX"'
      - 'PublicWidgetZones.HeadHtmlTag'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/configure-analytics.md
    quotes:
      - 'Go to **Configuration → Widgets**'
      - 'Select the **Is active** checkbox'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/plugins-in-nopcommerce.md
    quotes:
      - 'In the **Limited to stores** field, define the stores in which the plugin will be used.'
      - 'From the **Limited to customer roles** dropdown list, choose roles you want to be able to use this plugin.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/multi-store.md
    quotes:
      - 'you can override any setting value per store'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Views/Shared/_Root.Head.cshtml
    quotes:
      - 'widgetZone = PublicWidgetZones.HeadHtmlTag'
      - '@Html.Raw(commonSettings.HeaderCustomHtml)'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Views/Shared/Components/EuCookieLaw/Default.cshtml
    quotes:
      - '$(''#eu-cookie-bar-notification'').hide();'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Events/EventPublisher.cs
    quotes:
      - 'await logger.ErrorAsync(exception.Message, exception);'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/system-administration/log.md
    quotes:
      - 'To view the log, go to **System → Log**.'
order: 2
---

First find out whether the event should be visible in the browser at all. On nopCommerce, several are not:

| Event | Where to look |
|---|---|
| Google Analytics purchase and cart events from the bundled plugin | They are sent by the server, a purchase only once the order is paid.[^1] Nothing appears in the Network panel. Look in GA4 and in the nopCommerce log |
| Facebook Pixel events such as add to cart | The plugin keeps them in the session and prints them later.[^2] Look on the next page that loads |
| Your own tag on "add to cart" | On the standard theme's product lists and product pages, the cart is updated without a page load.[^3] A tag that waits for a new page misses it |

For methods that work on any site, see [events not firing](doc:concepts/tracking/events-not-firing).

## Nothing loads at all

1. View the page source and search for your ID. If you find `G-XXXXXXXXXX`, the Google Analytics plugin still has its default.[^4]
2. Under **Configuration → Widgets**, check that **Is active** is selected for the plugin.[^5]
3. Under **Configuration → Local plugins**, edit the plugin. **Limited to stores** and **Limited to customer roles** can leave out this store or guests.[^6]
4. In a multi-store installation, choose the store in the plugin's settings. Its own value overrides the shared one.[^7]
5. Check the theme. Head tags depend on two lines in `Views/Shared/_Root.Head.cshtml`: the widget zone `HeadHtmlTag` for plugins, and `commonSettings.HeaderCustomHtml` for pasted code.[^8] A theme with its own copy of that file may lack either one. Switch to the default theme on a test copy to compare.

Test in a private window. Your admin account has other roles than a visitor.

## The pixel starts late

With **Disable for users not accepting Cookie Consent** on, the pixel is left out until the visitor accepts.[^2] Clicking OK on the built-in cookie bar only saves the choice and hides the bar.[^9] It does not load anything, so the first page view is never sent and the pixel begins on the next page. This is by design. The Google plugin has no such setting; see [Google Analytics](doc:nopcommerce/with/google-analytics).

## Server events are missing

An error in a plugin's event code does not stop the order. nopCommerce catches it and writes it to the log.[^10] So the shop works and the event is simply gone.

Open **System → Log**[^11] and search for "Google Analytics" or "FacebookPixel". A line such as "Google Analytics. Error processing order from server side"[^1] has the cause in its details. If there is no error, Google may have accepted the request and dropped the event; turn on **UseSandbox** for a test order to see validation messages.

## Events arrive but are wrong

Purchases counted twice in Meta, missing refunds and missing product views are known limits of the bundled plugins, not faults in your setup. They are listed under [Google Analytics](doc:nopcommerce/with/google-analytics#problems-to-check-for) and [Meta Ads](doc:nopcommerce/with/meta-ads).
