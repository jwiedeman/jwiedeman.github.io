---
title: Events not firing
summary: Find out why a tag or an ecommerce event is missing on a BigCommerce store, from the data layer switch to checkout scripts and consent.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.bigcommerce.com/developer/docs/integrations/platform-solutions/analytics-with-bodl
    quotes:
      - 'Merchants must enable BODL in the store control panel for your script to subscribe to BODL events.'
      - 'A script that defines a function with the same name overrides the GA4 integration''s function and breaks Google Analytics tracking.'
      - 'defines a global function named subscribeOnBodlEvents'
      - 'window.bodlEvents.checkout.orderPurchased((payload) => {'
      - 'The storefront must use a stencil theme'
      - 'window.bodlEvents.cart.addItem((payload) => {'
      - 'the shopper must provide consent to the category of consent'
      - 'This event can trigger multiple times for a single order.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Data-Solutions
    quotes:
      - 'Click Show advanced settings to access the checkbox for enabling or disabling the data layer.'
      - 'Turn on the data layer must be enabled for GA4 to work'
  - url: https://docs.bigcommerce.com/developer/docs/integrations/scripts
    quotes:
      - 'If either of these is absent, scripts on that page with location set to head or footer, respectively, will not render.'
      - 'To render scripts, the store must have BigCommerce''s Optimized One-Page Checkout enabled.'
      - 'scripts added with the Scripts API will not render'
      - 'Catalyst storefronts running versions prior to 1.1 do not render scripts added through the Scripts API.'
      - 'the browser console will show an error that the script failed to execute'
      - 'which does not support rendering scripts inserted using the Scripts API or the Script manager'
      - 'This means that scripts are not guaranteed to fire on every page navigation'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Security-and-Privacy-Settings
    quotes:
      - 'if the nonce values do not match, it blocks the script from running'
      - 'added to the Content-Security Policy header of pages that can contain payment information, such as checkout and account pages'
      - 'you will need to manually add the nonce handlebar {{nonce}} to your script tags'
      - 'Scripts added via Script Manager, web analytics scripts, payment integration scripts, and checkout scripts automatically include a nonce attribute'
      - 'you can enable the checkbox next to Allow dynamic script execution'
      - 'Refused to evaluate a string as JavaScript'
      - 'Nonce script attributes are supported by Cornerstone version 6.16.1 or newer.'
      - 'Security settings can be accessed by going to Settings › Security & Privacy.'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/catalyst/guides/manually-installing-scripts
    quotes:
      - 'ignores other options, such as Order Confirmation'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Optimized-Single-Page-Checkout
    quotes:
      - 'Stencil-based themes pre-render the checkout page when a shopper using a supporting browser clicks on the Check out button in the cart.'
      - 'you may need to update your scripts to account for checkout pre-rendering'
      - 'only Chrome and Edge based browsers support'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/GA4
    quotes:
      - 'Using a custom checkout with our GA4 integration is not supported.'
      - 'the integration is unable to track events for most headless solutions'
      - 'However, Catalyst storefronts support our native GA4 integration via BODL.'
order: 2
---

First decide which half is broken: the tag does not load, or it loads and the event does not arrive. Open the page in a private window, accept the cookie banner and look for the tag in the Network panel. [Events not firing](doc:concepts/tracking/events-not-firing) covers the general method. This page covers BigCommerce's own causes.

## The tag does not load

| Where it is missing | Cause |
|---|---|
| Everywhere, on an old store | The theme runs on Blueprint, which ignores Script Manager [^3] |
| Everywhere, on Catalyst | The storefront is older than Catalyst 1.1 [^3] |
| Only in a local preview | The Stencil CLI does not render scripts added through the Scripts API [^3] |
| Some page types | That template lacks `{{head.scripts}}` or `{{footer.scripts}}` [^3] |
| Checkout and order confirmation | The store does not use Optimized One-Page Checkout,[^3] or the script's location is set to **Storefront pages** |
| Order confirmation, on Catalyst | Catalyst ignores scripts with that location [^5] |
| Until the banner is accepted | The script's [category](doc:bigcommerce/setup/add-scripts) waits for consent [^1] |

## The browser blocks it on checkout or account pages

Read the console on the page itself. Three causes apply there:

- **An outdated integrity hash.** The vendor changed the file, so no hash matches and the script fails with an error.[^3] Add the new hash to the script in Script Manager.
- **Nonce-based script security.** When this is on, a script without the right nonce is blocked on pages that can hold payment details. Script Manager adds the nonce for you. A tag written into the theme needs `nonce="{{nonce}}"`. Cornerstone supports this from version 6.16.1.[^4]
- **"Refused to evaluate a string as JavaScript".** The nonce setting also stops code that builds other code from text. **Allow dynamic script execution** lifts that, at the cost of a weaker policy. Changing the script is better.[^4]

Both nonce settings are in **Settings > Security & Privacy**.[^4]

## The tag loads but ecommerce events are missing

The GA4 connection reads from BODL, the platform's data layer.[^2] On a Stencil store, paste this in the console on a product page:

```js
typeof window.bodlEvents
```

`"undefined"` means the data layer is not on the page. Check **Turn on the data layer** under **[[fact:bigcommerce#data_solutions_path]] > Show advanced settings**.[^2] The object is documented for Stencil storefronts only,[^1] and most headless storefronts cannot use the GA4 connection at all. Catalyst is the exception.[^7]

If it returns `"object"`, look for these:

- **A name clash.** The GA4 connection defines a global function called `subscribeOnBodlEvents`. Another script that uses the same name replaces it and GA4 stops.[^1] Rename the function in your script.
- **A custom checkout.** The GA4 connection does not support one,[^7] so checkout steps and purchases have to come from your own code.

To watch a single event, run this before you act. It was written from BigCommerce's example and has not been run against a live store:

```js
window.bodlEvents.cart.addItem((payload) => console.log(payload));
```

## Checkout events arrive too early or twice

On Stencil stores with an uncustomized checkout, Chrome and Edge start rendering the checkout page when the shopper clicks **Check out**. BigCommerce warns that analytics you host yourself may need changes for this.[^6] A tag that counts a view as soon as it runs can count a page the shopper has not seen yet.

The BODL events for shipping and payment details can fire more than once per order.[^1] That is expected. Count orders by order ID.

## Pages after the first are missing on Catalyst

Catalyst changes pages without reloading the document, so a script is not certain to run again.[^3] Listen for navigation in the tag. [Single-page app tracking](doc:concepts/tracking/spa-tracking) explains how.
