---
title: Common problems
summary: Separate carts on different pages, stores that vanish on menus without page loads, broken product links after a URL change, and settings that do not take effect.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/set-base-url-for-storefront-widgets.md
    quotes:
      - "They'll have separate carts and the `/gift-card` page will have a popup checkout."
      - "Ecwid.setStorefrontBaseUrl('example.com/store');"
      - "The script must be added right after the widget integration code on your website"
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/dynamic-loading-for-storefront-widget.md
    quotes:
      - "you need to dynamically create and destroy the storefront widget on the website"
      - "if (typeof Ecwid != 'undefined') Ecwid.destroy();"
      - "Dynamic embedding supports only the main store widget"
      - "window.ecwid_dynamic_widgets = true;"
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/optimize-custom-website-seo-with-better-urls/enable-clean-store-urls-on-a-custom-website.md
    quotes:
      - "Access to its server rewrite rules"
      - "RewriteRule ^checkout/.+$ shop.html"
  - url: https://docs.ecwid.com/storefronts/store-configuration-settings/design-configs.md
    quotes:
      - "line to apply the changes"
      - "(https://docs.ecwid.com/storefronts/store-configuration-settings/behavioral-configs.md) do not require it."
      - "Ecwid.refreshConfig && Ecwid.refreshConfig();"
      - "window.ec.config.chameleon.colors = 'auto'; Ecwid.refreshConfig && Ecwid.refreshConfig();"
  - url: https://retail-support.lightspeedhq.com/hc/en-us/articles/47308832111259-Using-the-eCom-E-Series-site-builder-editor-and-themes
    quotes:
      - "All the changes you make in the editor are saved automatically."
      - "Changes won’t go live until you click Publish in the top right corner."
      - "Changing your theme may override updates you’ve made to content or images in your current theme."
  - url: https://docs.ecwid.com/get-started/add-more-features-to-your-custom-app.md
    quotes:
      - "Update token values on your end as old access tokens become unusable after that"
  - url: https://plugins.svn.wordpress.org/ecwid-shopping-cart/trunk/readme.txt
    quotes:
      - "Improved compatibility with the Jetpack plugin to ensure storefront scripts load correctly when 'Defer Non-Essential JavaScript' is enabled."
      - "We have improved compatibility with caching plugins such as WPRocket and Autoptimize, fixing many known issues."
order: 1
---

Tracking, speed and moving content have their own pages: [events not firing](doc:ecwid/troubleshoot/events-not-firing), [slow loading](doc:ecwid/troubleshoot/slow-loading) and [layout shift](doc:ecwid/troubleshoot/layout-shift).

## The cart is empty on another page

If you put Ecwid widgets on several pages, such as `/store`, `/sale` and `/gift-card`, each page has its own cart by default. A page with a single product opens its checkout in a popup.[^1]

Tell the secondary pages where the main store is. Put this right after the widget code on each of them:[^1]

```html
<script>
  Ecwid.setStorefrontBaseUrl('example.com/store');
</script>
```

All of them then use the checkout on the main store page.[^1]

## The store disappears when a visitor uses the menu

This happens on sites that change pages without reloading, such as React sites and some themes. The page element that held the store is gone, but Ecwid's script is still running and does not know it.

The site has to remove the store and create it again on each visit to the page. Ecwid documents a dynamic embed for this, using `window.ecwid_dynamic_widgets` and `Ecwid.destroy()`.[^2] It has two costs: it handles only the main store widget, not the search box or cart icon,[^2] and it [loads more slowly](doc:ecwid/troubleshoot/slow-loading#embed-it-the-direct-way) than the normal embed.

If the theme lets you turn off its page transitions, do that instead.

## Product links return "not found"

Clean store URLs look like real pages, but your server has no file for them. On a custom site, the server must send every product, cart and checkout address to the page that holds the store.[^3] If links work when clicked inside the store and fail when opened directly or refreshed, the rewrite rules are missing or were lost in a server move. Ecwid publishes a template for Apache.[^3]

## A design setting has no effect

Design settings need one more line after them. That means everything under `window.ec.storefront`, and the fonts and colors under `window.ec.config.chameleon`:[^4]

```html
<script>
  Ecwid.refreshConfig && Ecwid.refreshConfig();
</script>
```

The behavioral settings under `window.ec.config`, such as a redirect after purchase, do not need it.[^4]

## Instant Site still shows the old version

The editor saves your work by itself, which looks like publishing but is not. Nothing goes live until you click **Publish**. Changing the theme can overwrite text and images, so copy them somewhere first.[^5]

## The WordPress store is blank

Look first at plugins that delay or combine JavaScript. Ecwid's changelog records fixes for WP Rocket, Autoptimize and Jetpack's "Defer Non-Essential JavaScript".[^7] Update the Ecwid plugin, clear every cache, then turn the optimization plugin off. If the store returns, exclude `app.ecwid.com` in that plugin's settings.

## An integration stopped after a permission change

When the access scopes of a custom app change, the app has to be reinstalled. That creates new tokens, and the old ones stop working.[^6] Put the new token in every system that uses the app.
