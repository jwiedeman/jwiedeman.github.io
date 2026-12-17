---
title: Google Tag Manager on Magento
summary: Adobe Commerce has a built-in Tag Manager setting, but its events use the Universal Analytics format; checkout also blocks Custom HTML tags.
status: reviewed
checked: 2026-12-16
sources:
  - https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/google-tools/google-tag-manager
  - https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/google-tools/google-analytics
  - https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-25030
---

The built-in setting exists only in paid Adobe Commerce. On Magento Open Source, install the container as [any other script](doc:magento/setup/add-scripts) or with an extension.

## Turn it on in Adobe Commerce

1. Go to **[[fact:magento#google_api_path]]** and expand **Google Analytics**.
2. Set **Enable** to **Yes** and **Account type** to **Google Tag Manager**.
3. Enter the container ID and save.

## The events are in the old format

Commerce pushes the Enhanced Ecommerce events written for Universal Analytics: `productClick`, `addToCart`, `removeFromCart`, `checkout`, `checkoutOption` and `promotionClick`. GA4 uses other names and another item structure, so a GA4 tag that reads ecommerce from the data layer finds nothing it knows.

Either rebuild each event in the container with variables that map old fields to new ones, or use an extension that pushes the GA4 format and turn the built-in events off. Running both sends two sets.

Adobe's sample container is also built on Universal Analytics tags. Use it for its triggers and nonce variable, not its tags.

Adobe notes that `checkout` fires only for built-in payment methods. PayPal and other methods that redirect away do not trigger it.

## Custom HTML tags fail in checkout

From 2.4.7 the checkout page refuses inline scripts it has not approved. That includes scripts Tag Manager injects through Custom HTML tags. They work on every other page, which makes the fault easy to miss.

On 2.4.8 and later, pass Magento's nonce to the tag:

1. In Tag Manager, create a **JavaScript Variable** named `gtmNonce` with the global variable name `window.cspNonce`.
2. Add it to the script in your Custom HTML tag and select **Support document.write**:

```html
<script nonce="{{gtmNonce}}">
  // your code
</script>
```

On 2.4.7, add a hash of the script to `csp_whitelist.xml`. Tag Manager may rewrite the code before injecting it, so copy the hash Chrome prints in its error message, and expect to update it.

Any host your tags load from or send to must be [allowed as well](doc:magento/setup/add-scripts#content-security-policy).
