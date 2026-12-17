---
title: Common problems
summary: How to read Criteo's event status dashboard, and the usual causes of missing sales, unmatched product IDs, duplicate orders and old loader code.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.criteo.com/kb/guide/en/how-to-troubleshoot-criteo-onetag-errors-JA9r8CLYjC.md
  - https://help.criteo.com/kb/guide/en/validating-criteo-onetag-for-transactions-KQ5L4jN9Py.md
  - https://help.criteo.com/kb/guide/en/switching-to-the-dynamic-loader-for-criteo-onetag-2khAnEokH0.md
  - https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
  - https://help.criteo.com/kb/guide/en/understand-alerts-for-abnormal-drops-in-tag-events-cxJx0MP00R.md
order: 1
---

Start in **[[fact:criteo#events_path]]**. Each event type shows a status: **Issue** (fix it now; it hurts performance), **Optimization** (worth improving) or **Working**. The timeline chart shows when a problem started. Download the report for any flagged event; it lists recent events with their values, unmatched product IDs and duplicate order IDs. Criteo also emails alerts when an event used by a campaign or audience drops sharply.

## Fewer sales than your shop records

Criteo treats a gap of up to 20% as normal, because of blocked scripts and unsupported browsers. If it is larger:

1. Test an order with every payment method. Wallets and PayPal may not send the buyer back to the confirmation page, so the sales tag never fires.
2. Look for a pattern by device or browser.
3. Check that the sales tag fires on **every** order, not only the ones you think Criteo earned.

## Order values look wrong

Criteo computes the order value as unit price times quantity for each line. Passing the line total as `price` inflates revenue. Shipping, tax and order-level discounts are not deducted unless you reflect them in the prices yourself.

## Product IDs do not match the catalog

The "Top non-displayable" tab lists IDs seen in tags that Criteo cannot show, with the reason: not in the catalog, blocked, out of stock or missing data. Keep the match rate above 80%; below 60% Criteo says campaigns suffer. Compare the IDs in the tag with the `id` column of the feed.

## Duplicate transaction IDs

The same order ID arrives more than once. Possible causes are a confirmation page that reloads and a sales tag installed twice, for example by a plugin and by GTM. Fire the sales tag once per order.

## The tag fires but campaigns do not improve

- The page sends the wrong event, such as `viewList` on product pages with recommendation blocks.
- No email or other identifier is sent, so Criteo cannot recognize visitors on browsers that block cookies.
- The site still uses the static loader (`static.criteo.com/js/ld/ld.js` with no partner ID). Switch to the dynamic loader through **Reconfigure tags** in Events Tracking.

## Lead events are ignored

Lead `type` values are case-sensitive and must come from Criteo's list. `submitform` is not `SubmitForm`.
