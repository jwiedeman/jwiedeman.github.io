---
title: Apps
summary: What an app can touch when you install it, how to judge one first, and how to clean up after removing it.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/apps/build/online-store/theme-app-extensions
    quotes:
      - "Apps built in the theme app extension framework don't edit theme code"
      - "add app blocks in theme sections for precise positioning in a page's layout"
  - url: https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/configuration
    quotes:
      - "Apps that don't have a UI component, or that add floating or overlaid elements, extend themes using app embed blocks"
      - "By default, app embed blocks are deactivated after an app is installed"
      - "from Theme Settings > App embeds"
      - "App embed blocks are supported in vintage and in Online Store 2.0 themes"
      - "App blocks and app embed blocks can't be rendered on checkout step pages"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront
    quotes:
      - "it only works on themes that support JSON templates"
      - "On March 1, 2027, script tags stop loading on storefronts"
      - "Admin-created custom apps can't use app extensions, so they can't use theme app extensions or web pixels either"
      - "Move the script into the theme, using a custom Liquid block where possible"
      - "That service needs to release a real app that uses a theme app extension or a web pixel"
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "Securely access all surfaces, like storefront, checkout and post-purchase pages"
  - url: https://changelog.shopify.com/posts/central-and-secure-customer-behavior-analysis-with-pixels
    quotes:
      - "In your Shopify admin, go to Settings> Customer Events to install app pixels or add custom pixels"
  - url: https://changelog.shopify.com/posts/track-app-activity-and-permissions-from-settings
    quotes:
      - "Go to Settings > Apps to view activity and permission information for each app"
      - "See how many requests each app made across different areas of your store in the last 30 days"
      - "Understand which apps have access to sensitive customer data or other personal data"
  - url: https://shopify.dev/docs/storefronts/themes/os20
    quotes:
      - "When an app is uninstalled by a merchant, the app code is removed with it"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts
    quotes:
      - "Uninstalling an app from the Shopify admin doesn't always remove its code from the theme"
      - "Search theme files for the app name or its known script domains"
      - "tags that reference app snippets"
      - "View the page source in the browser and search for the app's domain"
  - url: https://shopify.dev/docs/apps/build/authentication-authorization/legacy/admin-custom-apps
    quotes:
      - "You can no longer create new admin-created custom apps"
      - "To create a new app, use the Dev Dashboard or Shopify CLI"
      - "Shopify pauses an admin-created custom app's API access after 180 days of no activity"
      - "Your app stays installed on the store"
      - "click Reactivate API access"
  - url: https://changelog.shopify.com/posts/the-checkout-liquid-theme-file-is-being-deprecated
    quotes:
      - "customizations to their checkout using the new checkout editor and public apps"
order: 3
---

Apps add what Shopify leaves out. Most are made by other companies, and installing one gives that company access to parts of your store.

## How an app reaches your store

| Route | What it is | Where you see it |
|---|---|---|
| Admin access | Reads or changes products, orders and customers | **Settings → Apps**[^6] |
| App block | Content you place in a section[^1] | Theme editor |
| App embed | A script or floating element on the storefront. Off until you turn it on[^2] | [[fact:shopify#app_embeds_path]] |
| App pixel | Receives customer events, including checkout[^4] | [[fact:shopify#customer_events_path]][^5] |
| Checkout extension | Content in checkout. [Which pages](doc:shopify/setup/add-scripts#checkout-and-order-status-by-plan) depends on your plan | Checkout editor[^10] |
| Theme code | Code written into your files | Code editor. Older apps do this |
| Script tag | Code Shopify adds when it serves the page | Only in the page source. Ends [[fact:shopify#script_tags_end]][^3] |

App blocks need a theme with JSON templates.[^3] Embeds work in any theme.[^2] Neither runs in checkout.[^2]

## Before you install

- Does the access it asks for fit what it does? A countdown timer does not need customer data.
- Does it add a script to every page? Try it on a duplicate theme and compare the [page speed](doc:shopify/troubleshoot/slow-loading).
- Does it duplicate something you have, or something Shopify does?
- What happens to your data if you leave? Ask before you trust an app with reviews, loyalty points or subscriptions.

For apps you already have, **Settings → Apps** shows how many requests each one made in the last 30 days and which can read sensitive customer data.[^6] An app with wide access and no activity is a good one to remove.

## Remove an app completely

Uninstalling takes an app's blocks and embeds with it, because their code never was in your theme.[^7] It does **not** always remove code the app wrote into your theme files.[^8]

1. Export anything you want to keep.
2. Uninstall the app in the admin.
3. Duplicate the theme, then open the code editor on the copy.
4. Search for the app's name and its script address. Look in `layout/theme.liquid` and `snippets/`.
5. Verify that the snippet belongs exclusively to the removed app. On the duplicate, remove the leftover snippet and its `{% render %}` or `{% include %}` call together.[^8]
6. Preview the copy on the pages where the app appeared. If the app touched the cart, add a product and change its quantity. Check for missing content and errors.
7. After the checks pass, publish the copy. View the storefront source and search for the old script address again.[^8]

If an old tracking request persists, compare the theme with the list of active [customer pixels](doc:shopify/setup/add-scripts). Removing a widget from one template does not establish which integration sent the request.

## Private apps for one store

Apps made inside the Shopify admin ("legacy custom apps") can no longer be created. New ones are made in the Dev Dashboard or with Shopify CLI. Existing ones keep working, but Shopify pauses an app's API access after 180 days without activity. It stays installed, and somebody has to click **Reactivate API access** in the Dev Dashboard.[^9]

The old kind cannot contain pixels or theme extensions, so one that puts scripts on your storefront has no direct replacement when script tags end. Its script has to move into the theme. If an outside service had you create the app and paste a token into its dashboard, only that service can fix it, by releasing a proper app.[^3]
