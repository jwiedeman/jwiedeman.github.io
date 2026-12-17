---
title: Craft CMS
summary: A self-hosted PHP content management system by Pixel & Tonic, with custom content fields and Twig templates written from scratch.
status: imported
---

Craft gives authors a flexible control panel and gives developers an empty canvas. It ships with no public theme, so every site's templates are written for it. That suits custom-built sites with a developer on hand. It is a poor choice if you want to pick a theme and start publishing the same day.

Craft Commerce, from the same company, adds products, carts and orders.

## How pages are built

- **Sections and entries** hold the content. Each section can have its own URL format and template.
- **Twig templates** print the pages. Most projects have one layout that the rest extend, which makes it the natural place for [site-wide scripts](doc:craft-cms/setup/add-scripts).
- **Element queries**, such as `craft.entries().section('news')`, fetch content inside a template.
- **Modules and plugins** extend Craft in PHP and can add code to pages without touching templates.

Craft can also run headless through its GraphQL API. Scripts then belong in the front end that reads it.

## Building a Data Layer with Twig

Craft's element queries return structured objects that map directly to analytics schemas. Build the data layer in Twig rather than parsing the DOM with JavaScript.

**Single entry page** (product, article, or any channel entry):

```twig
{# templates/_entries/product.twig #}
{% set product = entry %}
{% if product is defined and product %}
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'event': 'view_item',
    'ecommerce': {
      'items': [{
        'item_id': '{{ product.sku ?? product.id }}',
        'item_name': '{{ product.title|e("js") }}',
        'item_category': '{{ product.productCategory.one().title|default("Uncategorized")|e("js") }}',
        'price': {{ product.defaultPrice ?? 0 }}
      }]
    }
  });
</script>
{% endif %}
```

**Category or listing page** with multiple entries:

```twig
{# templates/_categories/listing.twig #}
{% set entries = craft.entries.section('products').relatedTo(category).limit(20).all() %}
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'event': 'view_item_list',
    'ecommerce': {
      'item_list_name': '{{ category.title|e("js") }}',
      'items': [
        {% for item in entries %}
        {
          'item_id': '{{ item.sku ?? item.id }}',
          'item_name': '{{ item.title|e("js") }}',
          'index': {{ loop.index0 }},
          'price': {{ item.defaultPrice ?? 0 }}
        }{% if not loop.last %},{% endif %}
        {% endfor %}
      ]
    }
  });
</script>
```

Always escape strings with `|e("js")` when injecting into JavaScript contexts. The default `|e` filter applies HTML escaping, which does not protect against quote-breaking in JS strings.

## Craft Commerce Tracking

Craft Commerce exposes order, line item, and variant objects in templates. The order confirmation page is the primary purchase tracking point.

```twig
{# templates/shop/order-confirmation.twig #}
{% set order = craft.commerce.orders
  .number(craft.app.request.getParam('number'))
  .isCompleted(true)
  .one() %}

{% if order %}
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'event': 'purchase',
    'ecommerce': {
      'transaction_id': '{{ order.shortNumber }}',
      'value': {{ order.totalPrice }},
      'tax': {{ order.totalTax }},
      'shipping': {{ order.totalShippingCost }},
      'currency': '{{ order.currency }}',
      'coupon': '{{ order.couponCode|default("")|e("js") }}',
      'items': [
        {% for item in order.lineItems %}
        {
          'item_id': '{{ item.sku|e("js") }}',
          'item_name': '{{ item.description|e("js") }}',
          'price': {{ item.salePrice }},
          'quantity': {{ item.qty }},
          'discount': {{ item.discount|abs }}
        }{% if not loop.last %},{% endif %}
        {% endfor %}
      ]
    }
  });
</script>
{% endif %}
```

For add-to-cart tracking, hook into the Commerce `add` form submission. A common pattern is a JavaScript event listener on the cart form:

```twig
{# templates/shop/_partials/add-to-cart.twig #}
{% js %}
  document.querySelector('.add-to-cart-form')?.addEventListener('submit', function() {
    dataLayer.push({
      'event': 'add_to_cart',
      'ecommerce': {
        'items': [{
          'item_id': '{{ product.defaultVariant.sku|e("js") }}',
          'item_name': '{{ product.title|e("js") }}',
          'price': {{ product.defaultVariant.price }},
          'quantity': parseInt(this.querySelector('[name="qty"]')?.value || 1)
        }]
      }
    });
  });
{% endjs %}
```

## Custom Module for Analytics

For projects where you need analytics injection without editing every template, create a Craft module. Modules are PHP classes loaded via Composer's autoloader.

```php
// modules/analyticsmodule/src/AnalyticsModule.php
namespace modules\analyticsmodule;

use Craft;
use craft\web\View;
use yii\base\Event;
use yii\base\Module;

class AnalyticsModule extends Module
{
    public function init()
    {
        parent::init();

        if (Craft::$app->getRequest()->getIsSiteRequest()) {
            Event::on(
                View::class,
                View::EVENT_END_BODY,
                function (Event $event) {
                    $env = Craft::$app->env;
                    if ($env !== 'production') {
                        return;
                    }

                    $entry = Craft::$app->urlManager->getMatchedElement();
                    $pageData = [
                        'content_type' => $entry instanceof \craft\elements\Entry ? $entry->section->handle : 'other',
                        'page_id' => $entry ? $entry->id : null,
                    ];

                    $js = "window.dataLayer=window.dataLayer||[];dataLayer.push("
                        . json_encode($pageData) . ");";

                    Craft::$app->getView()->registerJs($js, View::POS_END);
                }
            );
        }
    }
}
```

Register the module in `config/app.php`:

```php
return [
    'modules' => [
        'analytics-module' => \modules\analyticsmodule\AnalyticsModule::class,
    ],
    'bootstrap' => ['analytics-module'],
];
```

Use this when several people edit templates and the code must be added whichever one renders. The layout still needs its `endBody()` call, or a closing body tag that Craft can find.

## Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| Quotes break JavaScript strings | Using `\|e` (HTML escape) instead of `\|e("js")` in Twig | Always use `\|e("js")` for values inside JavaScript string literals |
| Commerce order data undefined | Template renders before Commerce completes the order | Filter with `.isCompleted(true)` on the order query before accessing line items |
| `entry` variable null on 404 pages | No entry matched the URL, but template still runs data layer code | Wrap in `{% if entry is defined and entry %}` guard |
| Scripts blocked by CSP headers | Content Security Policy missing GTM/gtag domains | Add `https://www.googletagmanager.com` and `https://www.google-analytics.com` to your CSP `script-src` directive |
| Price shows 0 for variant products | Accessing `defaultPrice` on a product with variants but no default price | Use `product.defaultVariant.price` to get the first variant's price |
| Tags fire twice in Live Preview | Live Preview loads the template alongside the published page | Check `{% if not craft.app.request.isLivePreview %}` before injecting scripts |
| Production tags fire on staging | Environment check missing from template | Wrap scripts in `{% if craft.app.env == 'production' %}` |
| Duplicate `gtm.js` requests | GTM snippet included in both base layout and a child template block | Place GTM only in the base layout `{% block head %}`; child templates should not redefine this block |
