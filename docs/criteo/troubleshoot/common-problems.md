---
title: Common problems
summary: How to read Criteo's event status dashboard, and the usual causes of missing sales, price warnings, unmatched product IDs, duplicate orders and drop alerts.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/how-to-troubleshoot-criteo-onetag-errors-JA9r8CLYjC.md
    quotes:
      - "There are three possible statuses"
      - "To download the Criteo OneTag report for any event flagged as having issues or ready to be optimized, click the download icon under **Actions** column."
      - "a sample of events recorded during the last 48 hours"
      - "Try to keep this number above 80% at all times. If the quality falls below 60%, it will impact the performance of your campaign."
      - "Products set as \"non-displayable\" in the catalog will be counted as not available in the feed."
      - "The product price passed on the Criteo OneTag must exactly match the product price"
      - "one or more Transaction IDs were duplicated on the Sales Confirmation page"
      - "It is likely that the value of the product ID is"
  - url: https://help.criteo.com/kb/guide/en/validating-criteo-onetag-for-transactions-KQ5L4jN9Py.md
    quotes:
      - "A difference of less than 20% is acceptable due to potential unsupported browsers or technical limitations on the user’s side."
      - "Ideally, you should test all payment methods."
      - "PayPal, for example, might not automatically redirect your users after the purchase."
  - url: https://help.criteo.com/kb/guide/en/criteo-onetag-advanced-settings-M2TiX6m90K.md
    quotes:
      - "you may need to implement the Criteo OneTag on the Pay Now button that redirects to the external domain"
      - "if (!window.cto_clicked){"
      - "window.clicked = true;"
      - "In the event that the order does not have an associated Transaction ID to pass into the Criteo OneTag when the user clicks on the Pay Now button, you can use this random function to generate one."
  - url: https://help.criteo.com/kb/guide/en/understand-alerts-for-abnormal-drops-in-tag-events-cxJx0MP00R.md
    quotes:
      - "Healthy event count is computed based on statistical data in the last 45 days unique to each partner."
      - "The alerting computation includes events from all environments"
      - "Your website recently experienced a significant increase in events (for example, due to seasonality) and then returned to normal"
      - "will receive a notification in the Commerce Growth platform along with an email notification"
      - "if there is a significant drop for an event that was used in a campaign or audience in the past week"
  - url: https://help.criteo.com/kb/guide/en/overview-of-conversion-events-CdSmb32hgX.md
    quotes:
      - "Naming must follow supported formats (case-sensitive), or events will not be recognized"
order: 1
---

Start in **[[fact:criteo#events_path]]**. Each event shows one of three statuses: **Issue** (fix it now), **Optimization** (worth improving) or **Working**. For the first two, click the download icon under **Actions**. The file holds a sample of events from the last 48 hours, the product IDs Criteo could not use and any repeated order IDs.[^1]

If no events arrive at all, use the [install checks](doc:criteo/setup/install#check-it).

## Fewer sales than your shop records

Criteo accepts a gap of up to 20%, because of unsupported browsers and technical limits on the visitor's side. If it is larger, place a test order with every payment method. PayPal and similar services may not send the buyer back to your confirmation page, so the sales tag never fires.[^2] Then look for a pattern by device or browser.

The best fix is automatic return from the payment provider. Criteo's fallback is to fire the sales tag from the Pay button instead.[^3] That has a cost: it also counts buyers who click and then give up.

If you use Criteo's sample code for that button, fix it first. It is meant to ignore double clicks, but it checks a variable named `cto_clicked` and then sets a different one, `clicked`, so the check never works.[^3] Set `window.cto_clicked = true` instead. Criteo also offers code for a random order ID.[^3] Avoid it, because a random ID can never be matched to an order in your shop or in Google Analytics.

## Price warnings

The warning means that the price in the tag differs from the price in your product feed. The tag needs the unit price, and it must match both the feed and the page.[^1] Look for a line total sent as `price`, tax included in one and not the other, or a sale price that reached the site before the feed.

## Product IDs do not match the catalog

The "Top non-displayable" tab of the download lists IDs that Criteo received but cannot show. Keep the match rate above 80%; below 60%, Criteo says campaigns suffer. A product that is in the feed but marked non-displayable counts as missing, so a low rate is not always a tag fault.[^1]

If every event carries the same product ID, the value was typed into the tag instead of read from the page.[^1]

## Repeated order IDs

"Transaction ID must be unique" means the same order arrived more than once.[^1] Look for a confirmation page that customers reload or reopen from an email, and for two copies of the tag, such as a plugin and Google Tag Manager. Fire the sales tag once per order.

## An alert says events dropped

Criteo watches events used in a campaign or audience in the past week. It compares the previous day's valid events with a healthy level computed from the last 45 days, and alerts Business and Administrator users in the platform and by email. The count covers web, iOS, Android and offline together, while the timeline chart splits them, so the drop may not show on the tab you have open. A return to normal after a busy season can also set it off.[^4]

## Lead events are ignored

Event names are case-sensitive.[^5] `submitform` is not `SubmitForm`. Compare yours with the [list of lead types](doc:criteo/reference/events#lead-types).
