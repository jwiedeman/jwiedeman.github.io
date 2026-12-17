---
title: Add scripts and tags
summary: osCommerce 4 has built-in modules for Google tags and a JavaScript box per theme. Version 2 and its forks need edits to PHP files or a header tag module.
status: imported
sources:
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/layouts/main.tpl
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/DesignController.php
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/helpers/Hooks.php
  - https://www.oscommerce.com/
order: 1
---

First find out which version you have. They share a name and almost no code.

| Version | How to tell |
|---|---|
| osCommerce 4 | The page source has `<meta name="generator" content="osCommerce 4.0">` |
| osCommerce 2 and forks such as CE Phoenix | The shop's root folder has files like `product_info.php` and `checkout_success.php` |

## osCommerce 4

For Google tools, use the built-in modules. See [Google Tag Manager](doc:oscommerce/with/google-tag-manager) and [Google Analytics](doc:oscommerce/with/google-analytics).

For anything else, use the theme's JavaScript box:

1. Open the list of themes in the admin and choose to customize your theme.
2. Go to the **JS** page of the theme designer.
3. Add the code **without** `<script>` tags. The theme prints it inside a script block in `<head>` on every page.
4. Save.

```javascript
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://example.com/tag.js';
  document.head.appendChild(s);
})();
```

The box belongs to **one theme**. If you switch themes or run several shop fronts with different themes, add it to each.

An error in this box can stop the code around it, so test on a copy of the theme first.

Developers can also add a file before `</body>` through an extension, with the hook page `frontend/layouts-main` and area `before-body-close`. Do not edit `lib/frontend/themes/basic/layouts/main.tpl`. It belongs to the core and updates replace it.

## osCommerce 2 and forks

Version 2.2 has no modules for this. Edit the file that prints `<head>`: in 2.2 that is each page file, such as `index.php` and `product_info.php`.

Version 2.3 and CE Phoenix print `<head>` in one template file and have **header tag modules** in `includes/modules/header_tags/`. A small module there is safer than an edit to the template, because you can switch it off in the admin. File layouts differ between forks, so look at an existing module in your own installation and copy its structure.

Keep a list of every core file you change. These versions have no protected place for your changes, and an update overwrites them.

This section comes from general knowledge of the 2.x code and was not checked against each fork.

## Checkout

Checkout pages run on your own server in every version and load the same layout. A payment provider's hosted page does not. Send the purchase on the success page.

## Check that it works

View the page source in a private window, not in the theme designer, which leaves out tracking code. Pages reload fully on navigation, so the request should appear on each page.
