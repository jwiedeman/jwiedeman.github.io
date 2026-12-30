---
title: Themes
summary: How a Shopify theme is built, how to change one without breaking the live store, and what you lose when you edit code or switch.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/storefronts/themes/architecture
    quotes:
      - "The base of the theme. Use the layout file to host repeated theme elements like headers and footers"
      - "The template that controls what's displayed on a page"
      - "Reusable pieces of Liquid code that can be rendered anywhere in the theme"
      - "contains all of the assets used in a theme, including image, CSS, and JavaScript files"
      - "Config files define settings in the Theme settings area of the theme editor, as well as store their values"
      - "JSON templates act only as a wrapper for sections, while Liquid templates contain code"
      - "The locales directory contains the locale files for a theme, which are used to provide translated content"
      - "Reusable, customizable modules of content that can be added to sections, removed, and reordered"
      - "A theme.liquid file must exist in this folder"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "Checkout pages don't use theme layouts"
  - url: https://shopify.dev/docs/storefronts/themes/os20
    quotes:
      - "Online Store 2.0 introduces a new JSON template format that lets you add new and existing sections to most pages in your theme"
      - "Merchants can continue using a vintage theme if it meets their needs"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates
    quotes:
      - "if product.liquid already exists, then you can't create product.json"
      - "JSON templates are data files that store a list of sections to be rendered, and their associated settings"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront
    quotes:
      - "An app block lets an app user place your content in the theme editor, but it only works on themes that support JSON templates"
      - "it's enabled per theme, so it needs to be active on whichever theme the store publishes"
      - "editing theme code takes the theme off its automatic upgrade path"
      - "Web pixels don't need to be activated in the theme editor"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/platform
    quotes:
      - "Pages rendered from .liquid templates aren't streamed yet"
  - url: https://shopify.dev/docs/storefronts/themes/tools/code-editor
    quotes:
      - "Find the theme that you want to edit, and then click ... > Edit code"
      - "Find previous versions of the current file in the Timeline panel at the bottom right"
      - "select an earlier version, review the differences, and click Revert contents in the upper-right corner"
  - url: https://shopify.dev/docs/storefronts/themes/tools/github
    quotes:
      - "It also commits changes made through the Shopify admin to the branch"
      - "Files are updated in GitHub whenever changes are made to a connected theme. This can't be disabled"
      - "these customizations are stored in setting files, which are part of the theme code"
      - "There are currently no conflict alerts in the code editor"
  - url: https://shopify.dev/docs/storefronts/themes/store/success/updates
    quotes:
      - "A theme is automatically updated only if all theme files, except settings_data.json and any JSON files in the /templates directory, are in their original state"
      - "they can apply the update to an unpublished copy of their theme to be reviewed and published"
      - "The updated theme is installed as an unpublished theme in their theme library"
      - "as a manual update if it contains at least one of the following code changes"
      - "A section or block is removed"
      - "A setting ID is changed or removed"
  - url: https://changelog.shopify.com/posts/schedule-publish-and-a-b-test-new-themes-and-checkout-and-customer-account-configurations
    quotes:
      - "Run an A/B test between two entirely different themes or checkout setups"
      - "go to Markets > Rollouts in your Shopify admin and create a Rollout"
  - url: https://changelog.shopify.com/posts/schedule-and-test-storefront-changes-with-rollouts
    quotes:
      - "Rollouts is available for merchants on Basic plans and above"
      - "Market-specific targeting is available for merchants on Advanced and Plus plans"
  - url: https://qikify.com/blogs/all-articles/shopify-native-a-b-test-rollouts
    quotes:
      - "Experiments, the A/B testing part, need the Grow plan or higher"
order: 1
---

A theme is the storefront: every page except checkout.[^2] A store can hold several themes, and one is live. Work on a copy and publish it when it is ready.

## What is inside

Shopify fixes the folder names.[^1]

| Folder | Holds |
|---|---|
| `layout/` | The frame around every page. `theme.liquid` is required |
| `templates/` | What each type of page shows: product, collection, cart and so on |
| `sections/` | Modules of page content that can be added and moved in the theme editor |
| `blocks/` | Smaller pieces that go inside sections |
| `snippets/` | Reusable code, included with `{% render 'name' %}` |
| `assets/` | Images, CSS and JavaScript |
| `config/` | Theme settings and their saved values |
| `locales/` | Translations |

A page is put together in that order: the layout wraps a template, the template lists sections, and sections hold blocks.

## Old and new themes

Since Online Store 2.0, templates can be JSON files that only list sections. That is what lets you add sections to most pages in the editor,[^3] and it is what app blocks need.[^5] Older "vintage" themes use `.liquid` templates. They still work,[^3] but they cannot hold app blocks, and Shopify does not yet [stream](doc:shopify/troubleshoot/slow-loading) their pages.[^6]

To tell which you have, open the code editor and look in `templates/`. `product.json` means new, `product.liquid` means vintage. A theme cannot have both.[^4]

## Change a theme safely

1. Duplicate the live theme.
2. Edit the copy. Try the theme editor first, because settings are easier to keep than code. If you need code, use **[[fact:shopify#edit_code_path]]**.[^7]
3. Preview it. Check a product, a collection, the cart and a phone-sized screen.
4. Publish the copy, and keep the old theme until you are sure.

In the code editor, the **Timeline** panel holds earlier versions of a file, and **Revert contents** brings one back.[^7]

To put a new theme in front of only some visitors, or to switch on a set date and back again, create a rollout under **Markets → Rollouts**.[^10] Rollouts need the Basic plan or higher, and aiming one at a single market needs Advanced or Plus.[^11] The app maker Qikify says that an A/B test needs Grow or higher.[^12]

For a team, connect a theme to GitHub. Changes then travel both ways: every edit in the admin, including a merchant moving a section, becomes a commit on your branch. This cannot be turned off. The code editor also gives no warning when it overwrites a newer version from GitHub, so agree on one place to edit code.[^8]

## What editing code costs you

A theme from the Theme Store updates itself only while its code files are untouched. Settings and JSON templates do not count, so work done in the theme editor does not stop updates. After a code edit, Shopify offers each update as an unpublished copy for you to review and publish. Updates that remove a section, a block or a setting always come that way, edited or not.[^9]

So put custom work in new files with clear names, change as few of the theme's own files as you can, and write down what you changed. Compare each update with your live theme before you publish it.

## Before you switch themes

These belong to the old theme and do not move by themselves:

- Scripts in `theme.liquid`, including [tracking code](doc:shopify/setup/add-scripts)
- App embeds, which are switched on per theme[^5]
- App blocks, section content and settings, which are stored in the theme's own files[^8]

[Pixels](doc:shopify/setup/add-scripts#custom-pixel) are configured separately from the theme.[^5] Products, orders and pages are store data. A pixel can still depend on a [custom event published by the old theme](doc:shopify/setup/data-layer#publish-your-own-event), so check the event source when you switch.

### Compare the same product in both themes

Choose a product with two variants and a price difference. Open it first in the current theme and then in the preview of the replacement. Repeat the same actions.

| Action | Check |
|---|---|
| Open the page | The product title, selected variant and currency match. |
| Pick another variant | The displayed price and the ID sent to analytics update together. |
| Add it to the cart | One addition appears with the selected ID and quantity. |
| Open a page that uses an app block | The block appears once and the surrounding content stays in place. |

If only the new theme fails, compare its app embeds, blocks and event handlers before changing store-wide pixel settings.
