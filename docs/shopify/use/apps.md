---
title: Apps
summary: What an app can touch when you install it, how to judge one first, and how to clean up after removing it.
status: reviewed
checked: 2026-12-16
sources:
  - https://shopify.dev/docs/apps/build/online-store/theme-app-extensions
  - https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/configuration
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts
  - https://shopify.dev/docs/apps/build/authentication-authorization/legacy/admin-custom-apps
  - https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels
order: 3
---

Apps add what Shopify leaves out. Each one is made by a separate company, and installing it gives that company the access listed on the install screen, until you uninstall it.

## How an app reaches your store

| Route | What it is | Where you see it |
|---|---|---|
| Admin access | Reads or changes products, orders and customers | The app's permissions |
| App block | Content you place in a section | Theme editor |
| App embed | A script or floating element on the storefront | [[fact:shopify#app_embeds_path]] |
| App pixel | Receives customer events, including checkout | [[fact:shopify#customer_events_path]] |
| Checkout extension | Content in checkout or after it | Checkout editor |
| Theme code | Code written into your files | Code editor. Older apps do this |
| Script tag | Code Shopify adds when it serves the page | Only in the page source. Ends [[fact:shopify#script_tags_end]] |

App blocks need a theme with JSON templates. Embeds work in any theme.

## Before you install

- Does the access it asks for fit what it does? A countdown timer does not need customer data.
- Does it add a script to every page? Try it on a duplicate theme and compare the [page speed](doc:shopify/troubleshoot/slow-loading).
- Does it duplicate something you have, or something Shopify does?
- What happens to your data if you leave? Reviews, loyalty points and subscriptions live in the app.

## Remove an app completely

Uninstalling removes the app's access, its blocks, its embeds and its pixel. It does **not** always remove code the app wrote into your theme.

1. Export anything you want to keep.
2. Uninstall the app in the admin.
3. Duplicate the theme, then open the code editor on the copy.
4. Search for the app's name and its script address. Look in `layout/theme.liquid` and `snippets/`.
5. Delete the leftover snippet **and** the `{% render %}` line that calls it.
6. Open the store, view the page source and search for the app's address again.

## Private apps for one store

Apps made inside the Shopify admin ("legacy custom apps") can no longer be created. Existing ones keep working. New ones are made in the Dev Dashboard or with Shopify CLI.

The old kind cannot contain pixels or theme extensions, so one that puts scripts on your storefront has no direct replacement when script tags end. Its script has to move into the theme, or the app has to be rebuilt.
