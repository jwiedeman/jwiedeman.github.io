---
title: Meta Pixel on Drupal
summary: "The Facebook Pixel module has a stable browser-only version and an alpha that adds the Conversions API. Neither supports Drupal 12 yet."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.drupal.org/api-d7/node.json?field_project_machine_name=facebook_pixel
    quotes:
      - 'Stable, client-side pixel only, receives maintenance fixes only.'
      - 'A complete rewrite, based on and merged with'
      - 'Please test carefully before upgrading from 2.x.'
      - 'you must make sure yourself that no tracking, client- or server-side, happens without valid consent'
  - url: https://packages.drupal.org/files/packages/8/p2/drupal/facebook_pixel.json
    quotes:
      - '"datestamp":"1792680406"'
      - '"version":"3.0.0-alpha2"'
      - '"drupal/core":"^11","facebook/php-business-sdk":"^26"'
      - '"version":"2.0.1"'
      - '"drupal/core":"^10 || ^11"'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/3.0.0-alpha2/config/install/facebook_pixel.settings.yml
    quotes:
      - 'client: enabled: true events: { }'
      - 'server: enabled: false'
      - 'respect_dnt: false'
      - 'include_fields: { }'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/2.0.1/facebook_pixel.module
    quotes:
      - 'ev=PageView&noscript=1'
      - '$facebook_event->addEvent(''ViewContent'', $data);'
      - '$facebook_event->addEvent(''CompleteRegistration'', $entity->id());'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/2.0.1/modules/facebook_pixel_commerce/src/EventSubscriber/CartSubscriber.php
    quotes:
      - '$this->facebookEvent->addEvent(''AddToCart'', $data, TRUE);'
      - '$this->facebookEvent->addEvent(''Purchase'', $data);'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/2.0.1/modules/facebook_pixel_commerce/src/Plugin/Commerce/CheckoutPane/FacebookCheckout.php
    quotes:
      - '$this->facebookEvent->addEvent(''InitiateCheckout'', $data);'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/3.0.0-alpha2/README.md
    quotes:
      - 'per-event configuration for enabling browser and server-side tracking independently'
      - 'otherwise Klaro! does not ask them for consent and nothing is blocked for them'
      - 'Navigate to **Configuration > Services > Facebook Pixel**'
      - '**Core:** - PageView - CompleteRegistration - ViewContent (nodes)'
      - '- ViewContent (products) - AddToCart - InitiateCheckout - AddPaymentInfo - Purchase'
      - 'Enable the "Facebook Pixel ViewContent Emitter" pseudo field.'
      - 'Conversions API dispatch is **not** consent-gated by default and fires for every visitor once enabled, regardless of consent.'
      - 'This approach allows the page itself to remain fully cacheable for anonymous users'
      - 'Orders checked out without consent carry no identifiers, so no Purchase is tracked for them.'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/3.0.0-alpha2/modules/facebook_pixel_commerce/src/EventSubscriber/PurchaseSubscriber.php
    quotes:
      - 'created by staff in the admin UI: those never pass through checkout, so'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/3.0.0-alpha2/facebook_pixel.install
    quotes:
      - 'Clear eu_cookie_compliance, as this version doesn''t support it anymore'
      - '''privacy.donottrack'' => ''privacy.respect_dnt'','
      - '2.x always tracked client-side with no per-event toggle.'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/2.0.1/config/install/facebook_pixel.settings.yml
    quotes:
      - 'eu_cookie_compliance: false'
      - 'donottrack: true'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/3.0.0-alpha2/src/Form/SettingsForm.php
    quotes:
      - '''#title'' => $this->t(''Events to track''),'
      - 'only fields checked here are ever included in a Conversions API event'
  - url: https://git.drupalcode.org/project/facebook_pixel/-/raw/3.0.0-alpha2/js/facebook_pixel.js
    quotes:
      - 'Generates a unique event ID for deduplication.'
      - 'fbq.disablePushState = true;'
---

The module is still called **Facebook Pixel** (`facebook_pixel`).

| | 2.x | 3.x |
|---|---|---|
| Status | Stable, maintenance fixes only [^1] | Alpha: 3.0.0-alpha2, October 2026 [^2] |
| Drupal | 10 and 11 [^2] | 11 [^2] |
| Conversions API | No [^1] | Yes, off until you enable it [^3] |
| Install | `composer require 'drupal/facebook_pixel:^2.0'` | `composer require 'drupal/facebook_pixel:^3.0@alpha'` |

Neither release allows Drupal 12 as of December 22, 2026.[^2] Version 3 is a rewrite that absorbed the separate Meta Pixel module, and its maintainers ask you to test carefully before upgrading.[^1]

## Events

Version 2 sends PageView, ViewContent for every content page, and CompleteRegistration.[^4] Its Commerce submodule adds AddToCart, Purchase[^5] and InitiateCheckout.[^6]

Version 3 adds AddPaymentInfo and lets you switch browser and server sending separately for each event.[^7] **On a new site no event is switched on,**[^3] not even PageView. Tick them under **Events to track**.[^11] **ViewContent needs a second step:** open the display settings of each content or product type and enable "Facebook Pixel ViewContent Emitter".[^7] Without it, the checkbox in the settings has no effect.

Server-side PageViews are triggered by a separate request from the browser, so pages stay cacheable for anonymous visitors.[^7] Hand-written PHP that prints events into the page can break that.

## Purchases that are missing on purpose

In version 3, an order that staff create in the administration pages never sends a Purchase, because it did not go through checkout.[^8] If you use the Klaro consent submodule, neither does an order from someone who refused.[^7] Expect Meta to show fewer purchases than Commerce.

## Consent

Blocking scripts in the browser does not stop the Conversions API. Once enabled, it sends events for every visitor, whatever they chose.[^7] Version 3 ships a submodule for the Klaro consent tool that holds back both, but only for visitors who have the **Use Klaro! UI** permission.[^7] With any other consent tool you have to stop the server events yourself.[^1]

**Upgrading from 2.x removes a consent setting.** Version 2 could work with the EU Cookie Compliance module.[^10] The update to version 3 deletes that setting, because the new version no longer supports it, and turns on every browser event.[^9] Have a replacement ready before you run the update.

Do Not Track also differs. A new 2.x site does not load the pixel for visitors whose browser sends that signal,[^10] while a new 3.x site ignores it.[^3] An upgraded site keeps its old value.[^9]

## Weak matching on server events

Version 3 leaves personal fields out of server events until you tick them under **Include fields in Conversions API**.[^11] None are ticked at first.[^3] That is the careful choice, but it explains a low match quality score. Decide with whoever owns your privacy policy before adding any.

## Double counting

Deduplication covers only the module's own pairs of browser and server events, which share an ID it generates.[^12] A second copy of the pixel in a Tag Manager container or theme has no matching ID, so it counts again.
