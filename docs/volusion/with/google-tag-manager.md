---
title: Google Tag Manager on Volusion
summary: A store with Site Designer and Premium Checkout needs the container ID entered in two places, or checkout is not tracked.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.volusion.com/s/google-tag-manager
  - https://help.volusion.com/s/premium-checkout
  - https://help.cartstack.com/article/59-volusion
---

The storefront and Premium Checkout have separate settings. Filling in one leaves the other untracked, and nothing warns you.

| Part of the store | Where the `GTM-` ID goes |
|---|---|
| Site Designer storefront | **Design → Site Designer**, the **Tags, Services & External Files** block, **Google Tag Manager**, enable and enter the ID, then **Publish** |
| Premium Checkout | **Settings → Checkout**, at the bottom: **Enable Google Tag Manager**, enter the ID, save |
| Classic theme | Container snippet in the template, through **Design → File Editor** |

The checkout location comes from a tool vendor's setup guide; Volusion's own article confirms the integration but does not show the field.

## Data for tags

- Volusion's **Enhanced Ecommerce Analytics** block and its Article 130 sample for Site Designer send purchases with `dataLayer.push`, using the GA4 `ecommerce` format. A container on the same page can read them.
- The same sample includes a `GA4_ID` for Volusion's own GA4 loading. If you also send GA4 events from the container, purchases are counted twice. Choose one route.
- Volusion does not document what Premium Checkout puts in the data layer. Use Tag Manager's preview with a test order and write down what appears before building purchase tags.

## First publish

Publishing a Site Designer theme for the first time switches the live store to it. If the store still runs a classic theme, add the container to the template instead.
