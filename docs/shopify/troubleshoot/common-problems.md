---
title: Common problems
summary: Symptom, cause and fix for the Shopify problems that come up most, from missing tracking to lost customizations.
status: proven
checked: 2026-12-22
sources:
  - url: https://changelog.shopify.com/posts/the-checkout-liquid-theme-file-is-being-deprecated
    quotes:
      - "checkout.liquid customizations will no longer work for in-checkout pages starting August 13, 2024"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status
    quotes:
      - "Script tags on the Order status page were sunset for Plus stores on August 28, 2025, and for all other stores on August 26, 2026"
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "Traditional Javascript pixels that are placed in the lax sandbox cannot access the top frame"
  - url: https://changelog.shopify.com/posts/new-default-setting-for-pixel-data-sharing
    quotes:
      - "we will pause data sharing until we see new signals"
      - "set pixels to 'always on' to maintain full data sharing at all times"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "If references to these objects aren't included, then you can't save or update the file"
  - url: https://shopify.dev/docs/storefronts/themes/tools/code-editor
    quotes:
      - "Find previous versions of the current file in the Timeline panel at the bottom right"
      - "click Revert contents in the upper-right corner"
  - url: https://shopify.dev/docs/storefronts/themes/store/success/updates
    quotes:
      - "The updated theme is installed as an unpublished theme in their theme library"
      - "The parent theme is not modified"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/limits
    quotes:
      - "Sections per JSON template 25"
      - "Blocks per section 50"
  - url: https://shopify.dev/docs/api/liquid/objects/product
    quotes:
      - "The lowest price of any variants of the product in the currency's subunit"
  - url: https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/configuration
    quotes:
      - "By default, app embed blocks are deactivated after an app is installed"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts
    quotes:
      - "Uninstalling an app from the Shopify admin doesn't always remove its code from the theme"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront
    quotes:
      - "On March 1, 2027, script tags stop loading on storefronts"
      - "it's enabled per theme, so it needs to be active on whichever theme the store publishes"
  - url: https://www.shopify.com/pricing
    quotes:
      - "Additional staff accounts 5 15 Unlimited"
  - url: https://changelog.shopify.com/posts/shopify-scripts-can-no-longer-be-edited-or-published
    quotes:
      - "June 30, 2026"
      - "All Shopify Scripts will stop executing entirely"
  - url: https://plausible.io/docs/shopify-integration
    quotes:
      - "Shopify has switched off Additional scripts and checkout.liquid customizations on the Thank you and Order status pages: on 28 August 2025 for Shopify Plus stores and on 26 August 2026 for all other plans"
order: 1
---

## Tracking

| Symptom | Likely cause | Fix |
|---|---|---|
| Purchases stopped between 2024 and 2026 | The script was in `checkout.liquid`,[^1] the **Additional scripts** box[^15] or an app's script tag on the order status page.[^2] Shopify ended all three | Move it to [a pixel](doc:shopify/setup/add-scripts) |
| No events at all from a pixel | Not connected, or waiting for consent | [Events not firing](doc:shopify/troubleshoot/events-not-firing) |
| An ad pixel went quiet by itself | Shopify pauses marketing pixels that seem to bring no traffic or sales[^4] | Set it to **Always on** in **[[fact:shopify#customer_events_path]]**[^4] |
| Everything is counted twice | Two copies of the same tool | Check the theme, custom pixels, apps and GTM. See the page for [GA4](doc:shopify/with/google-analytics#events-counted-twice), [GTM](doc:shopify/with/google-tag-manager#events-counted-twice) or [Meta](doc:shopify/with/meta-ads#events-counted-twice) |
| Analytics shows fewer orders than Shopify | Refused consent, ad blockers, orders made outside checkout | Expected. [Why](doc:shopify/with/google-analytics#why-ga4-shows-fewer-orders-than-shopify) |
| `gtag` or `fbq is not defined` in a pixel | The pixel's sandbox cannot reach the store's page[^3] | Load the library inside the pixel |
| Tracking disappeared after a redesign | The code was in the old theme | Add it to the new one, and switch app embeds on again: they are enabled per theme[^12] |

## Theme

| Symptom | Likely cause | Fix |
|---|---|---|
| `theme.liquid` cannot be saved | `{{ content_for_header }}` or `{{ content_for_layout }}` is missing[^5] | Put it back |
| The store broke after a code edit | A mistake in a Liquid file | Open the file, use **Timeline**, then **Revert contents**[^6] |
| Customizations are gone after an update | The update is a separate copy of the theme. The old one is unchanged[^7] | Publish the old copy again, then [move the edits over](doc:shopify/use/themes#what-editing-code-costs-you) |
| No more sections or blocks can be added | 25 sections per template, 50 blocks per section[^8] | Combine some. See [limits](doc:shopify/reference/limits) |
| Prices are 100 times too big | Liquid prices are in the currency's smallest unit[^9] | [Liquid mistakes](doc:shopify/use/liquid#common-mistakes) |

## Apps

| Symptom | Likely cause | Fix |
|---|---|---|
| An app was installed but nothing shows | Its embed is off, which is the default[^10] | Turn it on in **[[fact:shopify#app_embeds_path]]** |
| A removed app still loads scripts | It left code in the theme[^11] | [Clean up](doc:shopify/use/apps#remove-an-app-completely) |
| An app's storefront feature will stop on [[fact:shopify#script_tags_end]] | It uses script tags[^12] | Ask the developer, or replace the app |
| A custom discount or shipping rule stopped in mid-2026 | It was a Shopify Script. They all stopped on June 30, 2026[^14] | Rebuild it with Shopify Functions or an app |
| The store is slow or jumps about | App scripts, large images | [Slow pages](doc:shopify/troubleshoot/slow-loading), [layout shift](doc:shopify/troubleshoot/layout-shift) |

## Access

| Symptom | Likely cause | Fix |
|---|---|---|
| A user cannot be added | The plan's staff accounts are used up. Grow has 5 and Advanced 15; Basic lists none[^13] | [Plans](doc:shopify/admin/plans), or a [collaborator account](doc:shopify/admin/collaborators) |
| An agency suddenly cannot log in | Its collaborator access may have lapsed | [Collaborators](doc:shopify/admin/collaborators) |

## Finding the cause of something else

1. Write down the page, selected variant, market, sign-in state and the exact action that fails. Use the same product and market throughout.
2. Try a private window. If the issue disappears, compare saved state, consent choices and extensions. A fresh session changes several things at once.
3. Preview an untouched theme with the same product. If that works, compare the [theme settings, app blocks and embeds](doc:shopify/use/themes#before-you-switch-themes) before editing code.
4. On a duplicate of your theme, turn one app embed off, repeat the action, then restore the embed before testing the next one. Recheck with the suspected embed enabled to see whether the problem returns.
5. Record the first relevant browser console error and its file name. A script can fail because an earlier dependency did not load, so check the request before attributing the failure to the app.
