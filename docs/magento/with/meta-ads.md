---
title: Meta Ads on Magento
summary: Meta's official extension sends matched browser and server events, but it ignores Magento's cookie consent setting.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/magento/meta-for-magento2
  - https://commercemarketplace.adobe.com/meta-meta-for-magento2.html
  - https://packagist.org/packages/facebook/facebook-for-magento2
---

Use Meta's own extension, `meta/meta-for-magento2`. The older `facebook/facebook-for-magento2` is abandoned; remove it before installing the new one.

The extension installs the Pixel and the Conversions API together, and can sync the catalog. After installing, open **Facebook and Instagram > Overview** in the Admin to connect a Meta account. It needs Magento's Multi-Source Inventory modules, which some stores have removed.

## How events are matched

Each browser event carries an event ID, and the server event uses the same one, so Meta counts the pair once. A Pixel added by hand, by Tag Manager or by another extension has no matching ID. Its events are counted again. Keep one source.

Add to cart, checkout, payment, purchase, registration and wishlist events are sent by the server as they happen. Page, product, category and search views are sent by an extra request from the browser, because cached pages never reach Magento's code. An ad blocker that stops that request stops the server copy too.

## Gaps

- **Consent.** The Pixel code does not check Cookie Restriction Mode. It loads whether or not the visitor accepted cookies. Where consent is required, block it with your consent tool. Remember the server events, which a browser tool cannot stop.
- **Purchases depend on the success page.** The server event is triggered when that page opens, not when the order is saved. Customers who do not return from an external payment page are missed by both methods.
- **Products are identified by SKU** in purchase events. A catalog uploaded by other means must use SKUs as its IDs, or ads cannot match the products.
- **Several currencies.** The browser event passes the order total through Magento's price converter, which expects the base currency. Compare the value in Events Manager with a real order before trusting revenue from stores that sell in another currency.

The extension adds Meta's hosts to Magento's [security policy](doc:magento/setup/add-scripts#content-security-policy) itself.
