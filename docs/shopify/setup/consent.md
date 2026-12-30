---
title: Consent and privacy settings
summary: How Shopify's cookie banner, pixels and Customer Privacy API work together, and which scripts the banner does not control.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/api/customer-privacy
    quotes:
      - "This API is used to apply consent decisions to Shopify-managed surfaces, like pixels, audiences, and checkout"
      - "When the Shopify cookie banner is enabled, it displays in the configured regions and automatically passes consent to this API"
      - "For regions that are configured to require consent, non-essential purposes are not allowed by default until consent is given. For other regions, the default behavior is to allow all processing purposes"
      - "If you're using an app to provide cookie banners, then contact the app's developer"
      - "In these regions, the Global Privacy Control (GPC) is honored automatically"
      - "the opt out form is available to visitors from the configured regions, which is usually US states"
      - "Updates are published only when consent changes, not when the listener is added"
      - "doesn't include critical information like location and merchant configuration"
      - "Never read/modify any Shopify cookies directly or your processing will fail when new versions are released"
      - "Recording customer consent should only be done on a visitor interaction"
      - "the API is globally available at window.Shopify.customerPrivacy"
      - "Data sale / sharing opt-out is enforced independently from consent"
  - url: https://help.pandectes.io/en/article/how-to-disable-shopifys-customer-privacy-banner-1730yzc/
    quotes:
      - "In your Shopify admin, go to Settings > Customer privacy > Cookie banner"
      - "Select Remove cookie banner"
      - "review the selected regions in Settings > Customer privacy > Cookie banner > Regions. Click Edit to change them"
      - "Click More actions."
      - "Visibility shows a Set up banner button"
  - url: https://plausible.io/docs/shopify-integration
    quotes:
      - "By default, Shopify requires Marketing and Analytics permission for new pixels"
      - "In regions where Shopify asks for consent (usually the EEA and the UK)"
      - "Shopify doesn't show the banner again on the checkout or Thank you pages"
      - "Your storefront pageviews from the theme snippet aren't affected"
      - "Permission: Not required. Shopify loads the pixel for every visitor"
      - "The pixel runs only for visitors who gave the permissions you select"
  - url: https://shopify.dev/docs/api/web-pixels-api/pixel-privacy
    quotes:
      - "you can define the customer privacy settings that your pixel requires within your shopify.extension.toml file"
      - "Shopify's pixel manager will only load your pixel if there is visitor permission for all of the settings"
      - "you can define the customer privacy settings that your pixel requires directly within the user interface"
      - "use the init.customerPrivacy API"
      - "api.customerPrivacy.subscribe('visitorConsentCollected'"
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "All previously-registered events are then replayed, to capture any events that already occurred on the page"
  - url: https://changelog.shopify.com/posts/web-pixels-load-on-customer-accounts-and-order-status-page
    quotes:
      - "Shops must be using custom domain (ex. accounts.your-store.com) for customer accounts"
  - url: https://help.pandectes.io/en/article/how-to-improve-drop-in-statistics-in-shopify-or-3rd-party-analytics-new-version-1hqldt2/
    quotes:
      - "analytics tools such as Shopify Analytics, Google Analytics, or other third-party tracking tools can show a drop in recorded statistics"
  - url: https://help.pandectes.io/en/article/about-automatic-blocking-d7jlzr/
    quotes:
      - "will be blocked until consent is given from the store visitors"
order: 3
---

Shopify applies a visitor's choice to the things it manages, such as pixels, audiences and checkout.[^1] It does **not** hold back scripts in your theme. Plausible's Shopify guide says so of its own theme snippet: visitors who decline the banner are still counted.[^3] A theme script waits only if its own code checks consent or a consent app blocks it. Pandectes, for example, has an auto blocker for services you select.[^8]

This page describes how the settings behave. Which ones the law requires is a question for a lawyer.

## Turn on the banner

Go to **[[fact:shopify#customer_privacy_path]] → Cookie banner**. **Set up banner** starts it, and **Regions → Edit** decides where it applies.[^2] The menu names here are as documented by Pandectes, a consent app for Shopify.

The regions matter more than the look of the banner. In a region set to require consent, nothing beyond the essential is allowed until the visitor agrees. Everywhere else Shopify allows everything by default.[^1] The regions are usually the EEA and the UK.[^3]

For opt-out laws, such as those in some US states, there is a separate data sale opt-out page with its own regions. In those regions Shopify honors the browser's Global Privacy Control signal by itself.[^1] This opt-out is independent of the banner: someone can accept analytics and still refuse data sales.[^1]

## Using another company's banner

1. Remove Shopify's banner so visitors do not see two: **Cookie banner → More actions → Remove cookie banner**.[^2]
2. In the same place, set **Regions** to match the regions in your banner app.[^2] Shopify's default for a region applies until somebody answers, so where the two lists differ, pixels can run before anyone agrees.
3. Ask the vendor whether the app writes to Shopify's **Customer Privacy API**. Shopify's banner does that automatically.[^1] If the app does not, Shopify never learns that the visitor agreed, and your pixels stay silent.

## What each pixel waits for

An app pixel's privacy settings are written into the app by its developer. For a custom pixel you choose them yourself, in the pixel's **Customer privacy** section.[^4]

| Setting | Effect |
|---|---|
| Permission: Required, plus purposes | Where consent is required, the pixel runs only for visitors who allowed the purposes you tick.[^3] Elsewhere Shopify allows every purpose by default[^1] |
| Permission: Not required | The pixel runs for everyone, whatever the banner says[^3] |

New custom pixels require both Marketing and Analytics.[^3] An analytics tool left on that default loses visitors who allowed analytics but refused marketing.

After consent is given, an app pixel receives the events that already happened **on that page**.[^5] Shopify documents this for app pixels and does not say whether custom pixels get the same replay. The banner is not shown again in checkout or on the thank you page.[^3] A shopper who ignores it on the storefront therefore never sends a purchase to a pixel that needs permission, in regions that require consent.

## Check consent in your own code

This follows Shopify's reference and was not run on a live store.[^1]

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

Four rules from the same reference:[^1]

- Use these methods, not `currentVisitorConsent()`. That one returns only what the visitor clicked and ignores location and your settings. An empty answer means "allowed" in one region and "not allowed" in another.
- The event fires only when consent **changes**, not when you add the listener. Check the methods on page load too, or returning visitors are missed.
- Do not read Shopify's consent cookies. New versions will break your code.
- Never call `setTrackingConsent` except in response to something the visitor did.

There is a ready-made loader on [add scripts](doc:shopify/setup/add-scripts#consent). In a custom pixel, read `init.customerPrivacy` and subscribe with `api.customerPrivacy.subscribe('visitorConsentCollected', ...)`.[^4]

### Compare a new visit with a return visit

Test with the same market and banner settings. Record the effective permissions at page load and after each change.[^1]

| Action | What the integration should check |
|---|---|
| Open the store in a fresh session | The permissions returned by the privacy API before a click |
| Make a choice that changes a permission | The updated state when `visitorConsentCollected` fires |
| Reload without changing the choice | The initial state again. A listener waiting for a change can remain silent. |

If a pixel works only immediately after clicking the banner, check whether its startup code reads `init.customerPrivacy`.[^4] If only the account pages fail, check the domain below before changing banner logic.

## Order status and account pages

Pixels load on these pages only if customer accounts use your own domain, such as `accounts.example.com`.[^6] Without that, no consent setting will make them report.

## What you lose

Where consent is required, the numbers in Shopify's own analytics can fall as well as those in Google Analytics.[^7] Compare against the order list, which does not depend on tracking.
