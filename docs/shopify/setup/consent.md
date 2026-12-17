---
title: Consent and privacy settings
summary: How Shopify's cookie banner, pixels and Customer Privacy API work together, and which scripts the banner does not control.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/manage
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels
  - https://shopify.dev/docs/api/customer-privacy
  - https://shopify.dev/docs/api/web-pixels-api/pixel-privacy
  - https://shopify.dev/docs/apps/build/marketing/pixels
order: 3
---

Shopify's cookie banner controls Shopify's own cookies and everything on the **Customer events** page. It does **not** control scripts in your theme or scripts that apps add to it. Those keep running after a visitor clicks Decline, unless their code checks consent.

This page describes how the settings behave. Which ones the law requires is a question for a lawyer.

## Turn on the banner

1. Publish a privacy policy. The banner needs one.
2. Go to **[[fact:shopify#customer_privacy_path]] → Cookie banner**.
3. Leave **Use automated settings** on, or turn it off and choose regions yourself.

New stores have automated settings on. The banner then appears for visitors in the EEA and the UK, if you sell there. Elsewhere tracking is allowed until the visitor opts out.

For opt-out laws such as those in some US states, add the **Data sharing opt-out page** in the same place. In the regions you choose there, Shopify also honors the browser's Global Privacy Control signal.

## Using another company's banner

1. Remove Shopify's banner so visitors do not see two.
2. In the same screen, set the consent regions to match the regions in your banner app. Where they differ, data can be collected before anyone agrees.
3. Ask the vendor whether the app writes to Shopify's **Customer Privacy API**. If it does not, Shopify never learns that the visitor agreed, and your pixels stay silent.

## What each pixel waits for

| Setting | Effect |
|---|---|
| Permission: Required, plus purposes | The pixel waits until the visitor allows every purpose you tick |
| Permission: Not required | The pixel runs for everyone, whatever the banner says |
| Data sale | Decides whether the pixel stops for visitors who opted out of data sales |

New custom pixels require Marketing and Analytics and count as data sale. An analytics tool with that default loses visitors who allowed analytics but refused marketing. App pixel settings are fixed by the developer.

After consent is given, a pixel receives the events that already happened **on that page**. Events from earlier pages are not recovered.

## Check consent in your own code

```js
window.Shopify.loadFeatures([{ name: 'consent-tracking-api', version: '1.0' }], (error) => {
  if (error) return;
  const p = window.Shopify.customerPrivacy;
  p.analyticsProcessingAllowed();   // true or false
  p.marketingAllowed();
  p.preferencesProcessingAllowed();
  p.saleOfDataAllowed();
});

document.addEventListener('visitorConsentCollected', (e) => {
  // e.detail: analyticsAllowed, marketingAllowed, preferencesAllowed, saleOfDataAllowed
});
```

- Use these methods, not `currentVisitorConsent()`. That one returns only what the visitor clicked (`'yes'`, `'no'` or `''`). An empty answer means "allowed" in one region and "not allowed" in another.
- The event fires only when consent **changes**. A returning visitor never triggers it, so check the methods on page load too.
- Do not read Shopify's consent cookies. Their format changes.
- Never call `setTrackingConsent` except in response to a visitor's click.

There is a ready-made loader on [add scripts](doc:shopify/setup/add-scripts#consent). In a custom pixel, read `init.customerPrivacy` and subscribe with `api.customerPrivacy.subscribe('visitorConsentCollected', ...)`.

## Order status and account pages

If the store uses its own domain, the customer account domain must be a subdomain of it, such as `account.example.com`. Otherwise consent given on the store does not carry over, and pixels do not work on the order status page.

## What you lose

In consent regions, sessions and conversion rates in Shopify's own reports fall too, because visitors who decline are not tracked. Orders are still recorded.
