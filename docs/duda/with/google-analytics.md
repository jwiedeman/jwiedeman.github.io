---
title: Google Analytics on Duda
summary: The Google Tools field loads GA4 through Google tag gateway and the Native Store adds its events automatically, except checkout start.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.duda.co/hc/en-us/articles/26519964239767
  - https://support.duda.co/hc/en-us/articles/30486602387607
  - https://support.google.com/tagmanager/answer/14855153
---

Enter the `G-` ID at **[[fact:duda#google_tools_path]]**, press Enter, and republish. The field takes several IDs, including `AW-` and [GTM- containers](doc:duda/with/google-tag-manager).

Use it in preference to pasted code. The native field routes measurement through your own domain with Google tag gateway, free and with no setup. Pasted code does not get this.

## Store events

Duda's Native Store sends these once the ID is in place:

`view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `add_shipping_info`, `add_payment_info`, `purchase`

- **`begin_checkout` is not on the list.** Reports that start from it have an empty step. Build a funnel exploration from `view_cart` to `add_shipping_info` instead.
- **`view_item_list` is not on the list**, so product list performance cannot be reported.
- Sites on the older third-party store have a separate integration. Check which store the site uses before comparing events with this list.

## Problems

- **Page views doubled.** The same ID is in Google Tools and in Head HTML, Body End HTML, an HTML widget or a Tag Manager container. Keep one.
- **Nothing recorded.** The site was not republished. Tracking runs only on the live site, and reports can take a day.
- **Consent.** Duda's article does not say how this field behaves with consent apps. Test it: refuse consent in a private window and look for requests to Google.
