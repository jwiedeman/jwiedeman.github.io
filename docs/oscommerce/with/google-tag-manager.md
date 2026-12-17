---
title: Google Tag Manager on osCommerce
summary: The built-in osCommerce 4 module adds the container and ecommerce events. It can serve a saved copy of the container, so published changes may not appear at once.
applies_to: osCommerce 4
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/tagmanger.php
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/widgets/GoogleTagmanger.php
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/layouts/main.tpl
---

osCommerce 4 includes a **Google Tag Manager** module. Find it on the Google Analytics page in the SEO part of the admin, and install it for each shop front that needs it. Enter the `GTM-` ID there. Do not paste the container into the theme as well.

## Settings that matter

| Setting | What it does | Advice |
|---|---|---|
| `collect_measuring` | Sends events in the **old** Universal Analytics format | Turn off unless an old container still uses them |
| `collect_measuring_ga4` | Sends events in GA4 format | Turn on |
| `consent_mode` | Sets Google consent to denied and shows a simple cookie banner | Turn off if you use another consent tool |

With both formats on, each action puts two events in the data layer, such as `addToCart` and `add_to_cart`. Build triggers on one of them.

## Published changes can appear late

The shop can load the container from Google, or download it and serve its own copy from the theme folder. The setting that decides this is misleading. In the code checked in December 2026:

| `auto_update` | What happens |
|---|---|
| On | The container loads from Google. Published changes appear at once. |
| Off | The shop serves its saved copy. It is refreshed at most every 15 minutes, when someone visits, and only while the GA4 setting is on. |

The `debug_mode` setting is described as the one that loads the container from Google, but nothing in the module reads it. Your version may differ, so look in the Network panel: the address of the container script shows which copy you get.

If you see an old container, turn `auto_update` on, or delete `gtm_GTM-XXXXXXX.js` from the theme's `js` folder. Preview mode needs Google's copy.

## Events

`view_item_list`, `select_item`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout` and `purchase`.

- `item_id` is the **product ID**. The model number (SKU) is in `item_model`. If your Merchant Center feed uses model numbers, map `item_model` in the tag, or the products will not match.
- `add_to_cart` and `remove_from_cart` are stored in the visitor's session and printed on a later page load. If the visitor leaves first, they are lost.
- Pages that return "not found" do not load the container, so you cannot use it to track 404 errors.

## The consent banner

The module's banner starts with every category ticked, and its text is English and written into the code. Check whether that is acceptable where you sell.
