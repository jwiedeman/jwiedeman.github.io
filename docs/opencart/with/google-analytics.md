---
title: Google Analytics on OpenCart
summary: OpenCart 3's bundled extension only prints the code you paste, and OpenCart 4 dropped it; neither sends store events.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/extension/analytics/google.php
  - https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/common/header.php
  - https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/checkout/success.php
---

The name "Google Analytics" in OpenCart's extension list suggests more than it does.

| | OpenCart 3 | OpenCart 4 |
|---|---|---|
| Bundled extension | Yes | No. Install a third-party one |
| What it wants | The whole Google tag snippet, not the measurement ID | Depends on the extension |
| Page views | Yes | Yes |
| Product, cart and purchase events | None | Depends on the extension |
| Waits for the cookie banner | No | Yes, if a cookie policy page is set |

If you paste only the `G-` ID into the version 3 box, it is printed as text in the page and nothing is measured. The steps are on [add scripts and tags](doc:opencart/setup/add-scripts).

## Store events

You need a paid or free extension that names the events it sends, or your own code. Before choosing one, check that it states support for your exact version. Extensions for 3 do not run on 4.

Two details of OpenCart decide whether an extension or custom code gets purchases right:

- The success page clears the order number from the session before it is drawn. Code that looks for it in the template finds nothing. It has to be saved by an event handler that runs earlier.
- Order totals are stored in the store's default currency, next to the currency the customer used and its exchange rate. Sending the raw total with the customer's currency code reports the wrong revenue. Multiply by the order's `currency_value` first.

## Fewer visits after moving to version 4

With a cookie policy page set, version 4 does not print Analytics extensions until the visitor agrees. Visitors who ignore the banner are never counted. That is the intended behavior, not a fault in the tag.

## Double counting

The usual pair is the bundled box plus a marketplace extension, or either one plus a snippet left in the header template. Search the page source for the measurement ID and keep one copy.
