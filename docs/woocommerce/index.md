---
title: WooCommerce
summary: Open-source ecommerce plugin that turns a WordPress site into a store.
status: imported
---

WooCommerce adds products, a cart, checkout, orders and payments to WordPress. The core plugin is free. Payment, shipping, subscription and tax features often come from paid extensions. You host it yourself or use a WordPress host.

## How it works

- **It is WordPress.** Themes, plugins, users, caching and updates all work the WordPress way.
- **Two generations of cart and checkout.** Older stores use shortcodes and PHP templates. New stores use blocks, which render in the browser. Extensions and custom code written for one may do nothing on the other, so check which one a store uses before anything else.
- **Order storage.** High-Performance Order Storage keeps orders in their own database tables; older stores keep them in the WordPress posts tables. Code that uses WooCommerce's order functions works with both.
- **Pages load normally.** Adding from a product list is usually an AJAX request with no page load.

## Who it suits

Stores that already run on WordPress, need control over checkout, or sell in ways hosted platforms do not allow.

## When to choose something else

- Nobody will look after updates, backups and security. A hosted platform does that for you.
- You need predictable costs. Hosting, extensions and developer time vary more than a subscription.
- The store has very high traffic and no one to tune the database and caching.

## Common tracking faults

| Symptom | Usual cause |
|---|---|
| Revenue doubled | Two plugins, or a plugin and a theme field, both send purchases |
| Fewer sales in analytics than in WooCommerce | Customers did not return from the payment page |
| Checkout events stopped after a redesign | The store moved to the Checkout block and the code used template hooks |
| Nothing recorded while testing | You are logged in as an administrator |
