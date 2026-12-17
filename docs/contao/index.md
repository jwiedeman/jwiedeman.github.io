---
title: Contao
summary: An open-source PHP content management system built on Symfony, most used in German-speaking countries.
status: imported
---

Contao is an open-source PHP CMS built on Symfony. It is used mostly in German-speaking countries, and puts weight on accessible markup, permissions and several sites or languages in one installation.

A page's output is decided by its **page layout**, which belongs to a theme and lists the modules, style sheets and scripts to load. A child page without its own layout inherits its parent's.

Contao releases twice a year, in February and August. Long-term support versions get three years of fixes and a further year of security fixes: 5.3 is in long-term support until February 2027 and 5.7 until February 2029. Contao 6.0, released in August 2026, no longer supports `.html5` templates; only Twig templates work.

To add scripts, see [add scripts and tags](doc:contao/setup/add-scripts).

## Symfony Event Listeners for Server-Side Data

A `generatePage` hook can add page data to the head before the template renders:

```php
// src/EventListener/AnalyticsDataListener.php
namespace App\EventListener;

use Contao\CoreBundle\DependencyInjection\Attribute\AsHook;
use Contao\PageModel;
use Contao\LayoutModel;

#[AsHook('generatePage')]
class AnalyticsDataListener
{
    public function __invoke(PageModel $pageModel, LayoutModel $layout): void
    {
        $analyticsData = json_encode([
            'page_type' => $pageModel->type,
            'page_id' => $pageModel->id,
            'page_alias' => $pageModel->alias,
            'language' => $pageModel->language,
            'root_id' => $pageModel->rootId,
        ], JSON_HEX_TAG | JSON_HEX_APOS);

        $GLOBALS['TL_HEAD'][] = sprintf(
            '<script>window.dataLayer=window.dataLayer||[];dataLayer.push(%s);</script>',
            $analyticsData
        );
    }
}
```

With autoconfiguration on, the attribute registers the listener. Anything added to `TL_HEAD` is stored with the page in the shared cache, so never put visitor-specific values there.

## Isotope Ecommerce Tracking

Contao's primary ecommerce solution is the Isotope eCommerce extension. Track purchases on the order confirmation page using Isotope's post-checkout hook:

```php
// src/EventListener/IsotopeCheckoutListener.php
namespace App\EventListener;

use Isotope\Model\ProductCollection\Order;

class IsotopeCheckoutListener
{
    public function onPostCheckout(Order $order): void
    {
        $items = [];
        foreach ($order->getItems() as $item) {
            $items[] = [
                'item_id' => $item->getSku(),
                'item_name' => $item->getName(),
                'price' => $item->getPrice(),
                'quantity' => $item->quantity,
            ];
        }

        $data = json_encode([
            'event' => 'purchase',
            'ecommerce' => [
                'transaction_id' => $order->getDocumentNumber(),
                'value' => $order->getTotal(),
                'currency' => $order->getCurrency(),
                'items' => $items,
            ],
        ], JSON_HEX_TAG);

        $GLOBALS['TL_BODY'][] = sprintf(
            '<script>window.dataLayer=window.dataLayer||[];dataLayer.push(%s);</script>',
            $data
        );
    }
}
```

Register with the Isotope hook:

```php
// contao/config/config.php
$GLOBALS['ISO_HOOKS']['postCheckout'][] = [
    \App\EventListener\IsotopeCheckoutListener::class, 'onPostCheckout'
];
```
