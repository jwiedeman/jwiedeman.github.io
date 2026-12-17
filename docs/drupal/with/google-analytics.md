---
title: Google Analytics on Drupal
summary: The Google Tag module replaces the old Google Analytics module and sends login, search and Commerce events for you; its consent setting can hold back all data.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.drupal.org/project/google_tag
  - https://git.drupalcode.org/project/google_tag
---

Use the **Google Tag** module (`google_tag`), version 2.x. It loads GA4 directly, with no Tag Manager container needed, and sends events that you would otherwise have to write in PHP.

```bash
composer require drupal/google_tag
drush en google_tag -y
```

Then open **Configuration → Web services → Google Tag**, enter the measurement ID and save.

## Events it sends

| Source | Events |
|---|---|
| Core | `login`, `sign_up`, `search` |
| Commerce | `view_item`, `view_item_list`, `add_to_cart`, `remove_from_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase`, `refund` |
| Commerce Wishlist | `add_to_wishlist` |
| Webform | `purchase`, through a handler you add to the form |

Each can be turned off. A webform sends nothing until you add the handler, and the handler reports a *purchase*, not a lead. For `generate_lead`, call the `google_tag.event_collector` service from your own code. Use its `addDelayedEvent()` method before a redirect, so the event goes out with the next page.

## No data at all

Look at **Enforce Privacy Consent Policy** in the advanced settings. When it is on, the module sets all four Google consent types to denied on every page. They stay denied until a consent tool updates them. With no consent tool installed, they never change.

## Moving from the Google Analytics module

Installing Google Tag imports the settings of the older `google_analytics` module and stops it from printing its script, so the two do not double count. Uninstall the old one afterwards. If the site has both `google_analytics` and Google Tag 1.x containers, the update stops and asks you to choose which settings to keep.

## Double counting

The module cannot see other copies of the tag. Page views double if the same measurement ID is also in a theme template, an Asset Injector script, or a [Tag Manager container](doc:drupal/with/google-tag-manager). If you added Commerce events by hand, remove them before turning on the module's.
