---
title: Google Analytics on Drupal
summary: "The Google Tag module replaces the old Google Analytics module and sends login, search and most Commerce events. Refunds and two checkout steps need your own code."
status: proven
checked: 2026-12-22
sources:
  - url: https://packages.drupal.org/files/packages/8/p2/drupal/google_tag.json
    quotes:
      - '"version":"2.1.0"'
      - '"drupal/core":"^10.3 || ^11 || ^12"'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/google_tag.links.menu.yml
    quotes:
      - 'title: ''Google Tag'' description: ''Configure the website integration with Google Tag and Google Tag Manager.'''
      - 'parent: system.admin_config_services'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/google_tag.module
    quotes:
      - '->addDelayedEvent(''login'');'
      - '->addDelayedEvent(''sign_up'');'
      - '$collector->addEvent(''commerce_begin_checkout'', ['
      - 'The purchase is sent once per order'
      - 'addEvent(''commerce_view_item'', ['
      - 'if ($search_page instanceof SearchPageInterface) {'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/EventSubscriber/SearchApiSubscriber.php
    quotes:
      - '$this->collector->addEvent(''search'', ['
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/EventSubscriber/CommerceCartSubscriber.php
    quotes:
      - '''commerce_add_to_cart'','
      - '''commerce_remove_from_cart'','
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/EventSubscriber/CommerceWishlistSubscriber.php
    quotes:
      - '''commerce_add_to_wishlist'','
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/google_tag.views.inc
    quotes:
      - 'Google Tag: View item list event'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Plugin/views/area/CommerceProductViewItemList.php
    quotes:
      - '$this->eventCollector->addEvent(''commerce_view_item_list'', ['
  - url: https://www.drupal.org/api-d7/node.json?field_project_machine_name=google_tag
    quotes:
      - 'event when a submission is saved.'
      - 'add_shipping_info'
      - 'add_payment_info'
      - 'Each event can be turned off per container.'
      - 'stops that module from adding its own script, so tags are not sent twice'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/tests/src/Kernel/Events/CommerceRefundEventTest.php
    quotes:
      - '$collector->addEvent(''commerce_refund'', ['
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Plugin/GoogleTag/Event/Commerce/RefundEvent.php
    quotes:
      - 'event_name = "refund",'
      - '''items'' => [],'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Plugin/WebformHandler/GoogleTagPurchaseHandler.php
    quotes:
      - '$this->eventCollector->addDelayedEvent(''webform_purchase'', ['
      - 'if ($state === WebformSubmissionInterface::STATE_COMPLETED) {'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Plugin/GoogleTag/Event/WebformPurchase.php
    quotes:
      - '''webform_id'' => $submission->getWebform()->id(),'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/EventCollector.php
    quotes:
      - '$this->session->set(''google_tag_events'', $delayed_events);'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/EventSubscriber/ResponseSubscriber.php
    quotes:
      - '$response->addCommand(new GoogleTagEventCommand('
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Form/TagContainerForm.php
    quotes:
      - 'Enforce Privacy Consent Policy'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/js/gtag.js
    quotes:
      - 'gtag(''consent'', ''default'', { ad_storage: ''denied'', analytics_storage: ''denied'', ad_user_data: ''denied'', ad_personalization: ''denied'','
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Migration/GoogleAnalyticsMigrator.php
    quotes:
      - '''tag_container_ids'' => $accounts,'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Hook/GoogleTagRequirements.php
    quotes:
      - '$ga_settings->get(''custom.parameters'') === []'
      - 'In order to use Google Tag 2.x, you must decide the upgrade path between Google Tag 1.x and Google Analytics.'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/GoogleTagEventManager.php
    quotes:
      - '$definition[''event_name''] = $definition[''id''];'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/tests/src/Kernel/Events/WebformPurchaseEventTest.php
    quotes:
      - '''name'' => ''webform_purchase'','
---

Use the **Google Tag** module (`google_tag`). Version 2.1.0 supports Drupal 10.3, 11 and 12.[^1] It loads GA4 directly, with no Tag Manager container needed, and sends events that you would otherwise have to write in PHP.

Install it with `composer require drupal/google_tag`, enable it, open **Configuration > Web services > Google Tag**,[^2] enter the measurement ID and save.

## Events it sends

The project page lists more than the module fires by itself. This is what we found in the code of 2.1.0:

| Event | Sent when |
|---|---|
| `login`, `sign_up` | The core form is submitted, reported on the next page [^3] |
| `search` | Results are shown by the Search module[^3] or Search API [^4] |
| `view_item`, `begin_checkout`, `purchase` | Automatic with Commerce. A purchase is sent once per order [^3] |
| `add_to_cart`, `remove_from_cart` | Automatic with Commerce [^5] |
| `add_to_wishlist` | Automatic with Commerce Wishlist [^6] |
| `view_item_list` | Only after you add **Google Tag: View item list event** to the header or footer of the product view [^7][^8] |
| `add_shipping_info`, `add_payment_info`, `refund` | **Never, unless your own code asks for them** |

The project page names the last three among its Commerce events,[^9] and they can be switched on in the settings. But only their definitions are in the module. Nothing in it calls them. The refund event, for example, is triggered only in the module's own test,[^10] and it always has an empty item list.[^11] If refunds matter in your reports, plan to send them yourself.

`login` and `sign_up` are attached to Drupal's own forms, so a single sign-on login that skips the form does not count.

## Forms made with Webform

Nothing is sent until you add the module's handler to the form. The project page says the handler sends a purchase event,[^9] but the event arrives in GA4 under the name `webform_purchase`,[^20][^21] once the submission is complete.[^12] It carries the form's ID and the submission's ID, but no value.[^13] GA4 therefore does not count it as a purchase. Mark it as a key event yourself if it matters. For `generate_lead`, call the `google_tag.event_collector` service from your own code. Its `addDelayedEvent()` method keeps the event in the visitor's session until the next page,[^14] which is what you need before a redirect.

## Events arrive one page late

Anything that ends in a redirect is held and sent with the next page. If Drupal answers with Ajax instead, the event goes out with that answer.[^15] A visitor who closes the tab in between is never counted, and the page address on the event is the next page, not the one with the form.

## No data at all

Look at **Enforce Privacy Consent Policy** in the advanced settings.[^16] When it is on, the module sets four Google consent types to denied on every page.[^17] They stay denied until a consent tool updates them. With no consent tool installed, that never happens.

## Moving from the Google Analytics module

Installing Google Tag copies the settings of the older `google_analytics` module[^18] and stops that module from printing its script, so the two do not double count.[^9] Uninstall the old one afterwards. If the site has Google Tag 1.x containers and also `google_analytics` with custom parameters, the database update stops and says you must choose which to keep.[^19]

## Double counting

The module cannot see other copies of the tag. Page views double if the same measurement ID is also in a theme template, an Asset Injector script, or a [Tag Manager container](doc:drupal/with/google-tag-manager). If you added Commerce events by hand, remove them before turning on the module's. Lists that filter without a page load can [add page views too](doc:drupal/troubleshoot/events-not-firing#extra-page-views-from-filtered-lists).
