---
title: Google Tag Manager on Magento
summary: "Adobe Commerce has a built-in Tag Manager setting, but its events use the Universal Analytics format; checkout also blocks Custom HTML tags."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/google-tools/google-tag-manager
    quotes:
      - 'This is an exclusive feature that is available only in Adobe Commerce and is not available in Magento Open Source.'
      - 'Set Account type to Google Tag Manager.'
      - 'In the Container ID field, enter your GTM ID (GTM-xxxxxx).'
      - 'Choose Google Analytics and update the placeholder (UA-xxxxxx-x) with your own GA ID.'
      - 'Importing the cspNonce global variable into Google Tag Manager is supported only on Adobe Commerce version 2.4.8 and later.'
      - 'Name the variable gtmNonce.'
      - 'In the Global Variable Name field, enter window.cspNonce.'
      - 'Select Support document.write.'
      - 'The CSP Nonce Variable is included in the example container'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/google-tools/google-analytics
    quotes:
      - 'Enhanced Ecommerce is a plugin for Google Universal Analytics'
      - 'Create the following Universal Analytics tags'
      - 'The Checkout event is triggered for the built-in Commerce basic payment methods only'
      - 'This event is not executed for PayPal checkout and other external payment methods'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - 'remove_from_cart'
      - 'begin_checkout'
      - 'select_promotion'
  - url: https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-25030
    quotes:
      - 'The JavaScript from the Google Tag Manager Custom HTML Tag is injected into the storefront by Google Tag Manager itself.'
      - 'this script is not pre-whitelisted in the CSP settings and is subsequently blocked from execution by the browser'
      - 'GTM may modify the JavaScript before injecting it into the Document Object Model (DOM)'
      - 'In your custom module, utilize CSP Nonce Provider and pass the nonce to the JavaScript.'
      - 'In the last sentence of the error message, you find the generated hash code for the blocked script.'
      - 'be prepared to update the hash in your whitelist periodically'
      - 'please roll back these customizations before upgrading to Adobe Commerce 2.4.8 or higher'
      - 'if the GTM account is compromised, an attacker can inject malicious JavaScript into the storefront and sign it with the nonce'
  - url: https://developer.adobe.com/commerce/php/development/security/content-security-policies
    quotes:
      - 'Adobe Commerce and Magento Open Source 2.4.7 and later include a Content Security Policy (CSP) nonce provider'
---

The built-in setting exists only in paid Adobe Commerce.[^1] On Magento Open Source, install the container as [any other script](doc:magento/setup/add-scripts) or with an extension.

## Turn it on in Adobe Commerce

The setting shares a section with the old Google Analytics fields.[^1]

1. Go to **[[fact:magento#google_api_path]]** and expand **Google Analytics**.
2. Set **Enable** to **Yes** and **Account type** to **Google Tag Manager**.
3. Enter the container ID and save.

## The events are in the old format

Adobe's setup guide builds its triggers on the Enhanced Ecommerce events of Universal Analytics: `productClick`, `addToCart`, `removeFromCart`, `checkout`, `checkoutOption` and `promotionClick`.[^2] GA4 has its own names, such as `remove_from_cart`, `begin_checkout` and `select_promotion`.[^3] A GA4 tag that waits for those names never fires.

Either rebuild each event in the container with variables that map old fields to new ones, or use an extension that pushes the [GA4 format](doc:google-tag-manager/setup/ecommerce) and turn the built-in setting off. Running both sends two sets.

Adobe's sample container still asks for a `UA-` property ID.[^1] Use it for its triggers and nonce variable, not its tags.

Adobe notes that `checkout` fires only for the basic built-in payment methods. PayPal and other external methods do not trigger it.[^2]

## Custom HTML tags fail in checkout

From 2.4.7 the [checkout page refuses inline scripts](doc:magento/setup/add-scripts#content-security-policy) it has not approved. Tag Manager injects the code of a Custom HTML tag itself, so Magento never gets to approve it.[^4] The same tag works on pages that only report violations, which makes the fault easy to miss.

On Adobe Commerce 2.4.8 and later, pass Magento's nonce to the tag:[^1]

1. In Tag Manager, create a **JavaScript Variable** named `gtmNonce` with the global variable name `window.cspNonce`.
2. Add it to the script in your Custom HTML tag and select **Support document.write**:

```html
<script nonce="{{gtmNonce}}">
  // your code
</script>
```

On Adobe Commerce 2.4.7 and on Magento Open Source, type `window.cspNonce` in the browser console at checkout first. If it is undefined, a small custom module has to set it on every page.[^4] The nonce provider it needs is in both editions from 2.4.7.[^5] Remove that module before you upgrade Adobe Commerce to 2.4.8.

The nonce approves whatever the container injects. Adobe warns that someone who takes over the Tag Manager account could then sign malicious code.[^4] Limit who can [publish the container](doc:google-tag-manager/admin/roles).

Without a nonce, add a hash of the script to `csp_whitelist.xml`. Tag Manager may rewrite the code before injecting it, so copy the hash from the browser's error message, and expect to update it.[^4]

Any host your tags load from or send to must be [allowed as well](doc:magento/setup/add-scripts#content-security-policy).
