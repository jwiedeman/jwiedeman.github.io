---
title: Drupal
summary: An open-source PHP content management system built from modules, suited to large, structured or multilingual sites with a developer on hand.
status: imported
---

Drupal is free software that you host yourself or through a Drupal hosting company. A small core handles content, users and permissions. Almost everything else comes from modules, most of them free.

It fits sites with many content types, editors, languages or access rules, such as universities and governments. For a small site that one person maintains, it is more work than it is worth: updates go through Composer and the command line, and major versions arrive every two years or so.

## How a page is built

- **Modules** add features through hooks and services written in PHP.
- **Themes** draw the HTML with Twig templates. `html.html.twig` holds the outer page.
- **Asset libraries** load CSS and JavaScript. [Add scripts and tags](doc:drupal/setup/add-scripts) uses them.
- **Caching** is on by default. Anonymous visitors get a stored copy of the whole page, so code that depends on who is looking must declare that with cache contexts, or everyone sees the first visitor's version.

## Data Layer Setup

### Using the dataLayer Contrib Module

The `dataLayer` module pushes page metadata to `window.dataLayer` for scripts that load later in the page. Install it:

```bash
composer require drupal/datalayer
drush en datalayer -y
drush cr
```

Configure at `/admin/config/search/datalayer`. Enable entity metadata for content types, taxonomy terms, and user data. The module outputs structured data like this on every page:

```javascript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  "drupalLanguage": "en",
  "drupalCountry": "US",
  "entityType": "node",
  "entityBundle": "article",
  "entityId": "42",
  "entityLabel": "Getting Started with Analytics",
  "entityTaxonomy": {
    "tags": ["analytics", "implementation"]
  },
  "userUid": "0",
  "userRoles": ["anonymous"]
});
```

### Custom Data Layer via Preprocess Functions

For data the `dataLayer` module does not expose, use a preprocess function in your theme's `.theme` file:

```php
<?php

/**
 * Implements hook_preprocess_html().
 */
function mytheme_preprocess_html(array &$variables) {
  $route_match = \Drupal::routeMatch();
  $node = $route_match->getParameter('node');

  $data = [
    'pageType' => 'default',
    'contentGroup' => 'other',
  ];

  if ($node instanceof \Drupal\node\NodeInterface) {
    $data['pageType'] = $node->getType();
    $data['contentGroup'] = $node->getType();
    $data['contentTitle'] = $node->getTitle();
    $data['contentAuthor'] = $node->getOwner()->getDisplayName();
    $data['contentPublished'] = date('Y-m-d', $node->getCreatedTime());

    if ($node->hasField('field_category') && !$node->get('field_category')->isEmpty()) {
      $term = $node->get('field_category')->entity;
      $data['contentCategory'] = $term ? $term->getName() : '';
    }
  }

  $variables['#attached']['html_head'][] = [
    [
      '#type' => 'html_tag',
      '#tag' => 'script',
      '#value' => 'window.dataLayer = window.dataLayer || []; window.dataLayer.push(' . json_encode($data) . ');',
      '#weight' => -100,
    ],
    'custom_datalayer',
  ];
}
```

The `#weight` of `-100` ensures this script renders before GTM's container snippet.

## Ecommerce Tracking with Drupal Commerce

The [Google Tag module](doc:drupal/with/google-tag-manager) already sends Commerce events. Write your own only if you need different data. Commerce uses its own entity types (`commerce_product`, `commerce_order`, `commerce_order_item`), and an event subscriber can read them:

```php
<?php

namespace Drupal\mysite_analytics\EventSubscriber;

use Drupal\commerce_cart\Event\CartEntityAddEvent;
use Drupal\commerce_cart\Event\CartEvents;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;

class CommerceAnalyticsSubscriber implements EventSubscriberInterface {

  public static function getSubscribedEvents() {
    return [
      CartEvents::CART_ENTITY_ADD => 'onCartAdd',
    ];
  }

  public function onCartAdd(CartEntityAddEvent $event) {
    $order_item = $event->getOrderItem();
    $product_variation = $order_item->getPurchasedEntity();
    $product = $product_variation->getProduct();

    $item_data = [
      'event' => 'add_to_cart',
      'ecommerce' => [
        'currency' => $order_item->getTotalPrice()->getCurrencyCode(),
        'value' => (float) $order_item->getTotalPrice()->getNumber(),
        'items' => [[
          'item_id' => $product_variation->getSku(),
          'item_name' => $product->getTitle(),
          'price' => (float) $order_item->getUnitPrice()->getNumber(),
          'quantity' => (int) $order_item->getQuantity(),
        ]],
      ],
    ];

    // Store in session for the next page load to push via dataLayer
    $session = \Drupal::request()->getSession();
    $pending = $session->get('analytics_events', []);
    $pending[] = $item_data;
    $session->set('analytics_events', $pending);
  }

}
```

Register the subscriber in `mysite_analytics.services.yml`:

```yaml
services:
  mysite_analytics.commerce_subscriber:
    class: Drupal\mysite_analytics\EventSubscriber\CommerceAnalyticsSubscriber
    tags:
      - { name: event_subscriber }
```

Then flush pending events on the next page load via `hook_page_attachments`:

```php
function mysite_analytics_page_attachments(array &$attachments) {
  $session = \Drupal::request()->getSession();
  $events = $session->get('analytics_events', []);

  if (!empty($events)) {
    $js = 'window.dataLayer = window.dataLayer || [];';
    foreach ($events as $event) {
      $js .= 'window.dataLayer.push(' . json_encode($event) . ');';
    }
    $attachments['#attached']['html_head'][] = [
      [
        '#type' => 'html_tag',
        '#tag' => 'script',
        '#value' => $js,
        '#weight' => -99,
      ],
      'commerce_analytics_events',
    ];
    $session->remove('analytics_events');
  }
}
```

## Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| Data layer shows stale values on repeat visits | Drupal Page Cache serves cached HTML to anonymous users, including old `dataLayer.push()` calls | Add cache contexts to your render elements: `'#cache' => ['contexts' => ['url.path']]` |
| Duplicate `dataLayer.push()` calls | Both the `dataLayer` module and custom preprocess code are pushing overlapping keys | Choose one source of truth per data point; disable overlapping fields in the `dataLayer` module config |
| Ecommerce events fire with `undefined` values | Commerce entity fields are not loaded in the current context (e.g., accessing the entity from an event subscriber before it is fully saved) | Use `$event->getOrderItem()` after the entity save is complete; check that the product variation has a SKU |
| `hook_page_attachments` code does not run on cached pages | Anonymous page cache serves the full response from cache, skipping all hooks | Use cache tags/contexts so the page varies by the data you need, or use Dynamic Page Cache for authenticated users |
| User role data missing from data layer for anonymous users | Anonymous users all share the same cached page, so role-based data layer values are meaningless | Use `session` cache context or move user-specific data to a separate AJAX endpoint loaded client-side |
| Tracking scripts load twice | Both a contrib module and a Twig template are injecting the same script | Remove the Twig-based injection; always prefer the module approach |
