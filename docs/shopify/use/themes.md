---
title: Themes
summary: How a Shopify theme is built, how to change one without breaking the live store, and what you lose when you switch.
status: reviewed
checked: 2026-12-16
sources:
  - https://shopify.dev/docs/storefronts/themes/architecture
  - https://shopify.dev/docs/storefronts/themes/architecture/layouts
  - https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates
  - https://shopify.dev/docs/storefronts/themes/os20
  - https://shopify.dev/docs/storefronts/themes/tools/code-editor
  - https://shopify.dev/docs/storefronts/themes/tools/github
  - https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront
order: 1
---

A theme is the storefront: every page except checkout. A store can hold several themes, and one is live. Work on a copy and publish it when it is ready.

## What is inside

| Folder | Holds |
|---|---|
| `layout/` | The frame around every page. `theme.liquid` is required |
| `templates/` | One file per page type: product, collection, cart, page and so on |
| `sections/` | Blocks of page content that can be added and moved in the theme editor |
| `blocks/` | Smaller pieces that go inside sections |
| `snippets/` | Reusable code, included with `{% render 'name' %}` |
| `assets/` | Images, CSS and JavaScript |
| `config/` | Theme settings and their saved values |
| `locales/` | Translations |

A page is put together in that order: the layout wraps a template, the template lists sections, and sections hold blocks.

## Old and new themes

Since 2021 (Online Store 2.0) templates can be JSON files that only list sections. That is what lets you add sections to any page in the editor, and it is what app blocks need. Older "vintage" themes use `.liquid` templates. They still work, but app blocks do not, and Shopify does not stream their pages, which makes them slower to start showing.

To tell which you have, open the code editor and look in `templates/`. `product.json` means new, `product.liquid` means vintage.

## Change a theme safely

1. Go to **Online Store → Themes**, open the **…** menu on the live theme and choose **Duplicate**.
2. Edit the copy. Try **Customize** first, because settings are easier to keep than code. If you need code, use **Edit code**.
3. Preview it. Check a product, a collection, the cart and a phone-sized screen.
4. Publish the copy. The old theme stays in the list, so you can publish it again if something is wrong.

In the code editor, the **Timeline** panel holds earlier versions of a file, and **Revert contents** brings one back.

For a team, connect a theme to GitHub. Changes then travel both ways: every edit in the admin, including a merchant moving a section, becomes a commit on your branch. This cannot be turned off.

## What editing code costs you

Editing the code takes the theme off its automatic update path. You then have to carry your changes into each new version by hand. Put custom work in new files with clear names, change as few of the theme's own files as you can, and write down what you changed.

## Before you switch themes

These belong to the old theme and do not move by themselves:

- Scripts in `theme.liquid`, including [tracking code](doc:shopify/setup/add-scripts)
- App embeds, which must be switched on again
- App blocks and their positions
- Section content and settings

[Pixels](doc:shopify/setup/add-scripts#custom-pixel) are not part of the theme and keep working. So do products, pages, menus and orders.
