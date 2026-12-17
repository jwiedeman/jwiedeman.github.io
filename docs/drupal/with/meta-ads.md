---
title: Meta Pixel on Drupal
summary: The Facebook Pixel module has a stable browser-only version and an alpha that adds the Conversions API; choose by core version and tolerance for risk.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.drupal.org/project/facebook_pixel
---

The module is still called **Facebook Pixel** (`facebook_pixel`).

| | 2.x | 3.x |
|---|---|---|
| Status | Stable, maintenance fixes only | Alpha (3.0.0-alpha2, October 2026) |
| Drupal | 10 and 11 | 11 |
| Browser pixel | Yes | Yes |
| Conversions API | No | Yes, with automatic deduplication |
| Install | `composer require 'drupal/facebook_pixel:^2.0'` | `composer require 'drupal/facebook_pixel:^3.0@alpha'` |

Version 3 is a rewrite that absorbed the separate Meta Pixel module. Its maintainers ask you to test carefully before upgrading from 2.x.

## Events

Version 3 covers PageView, ViewContent, CompleteRegistration, and the Commerce events AddToCart, InitiateCheckout and Purchase. Browser and server sending can be switched separately for each event. Page views are sent in a way that keeps pages cacheable for anonymous visitors. Hand-written PHP that prints events into the page often breaks that.

## Consent

Blocking scripts in the browser does not stop the Conversions API, because those events leave from your server. Version 3 ships a submodule for the Klaro consent tool that blocks both. With any other consent tool you have to stop the server events yourself.

## Double counting

Deduplication covers only the module's own pairs of browser and server events. A second copy of the pixel in a Tag Manager container or theme has no matching event ID, so it counts again.
