---
title: Meta Ads on Volusion
summary: The pixel code printed in Volusion's help article has two errors that stop it. Use the code from Meta, and add purchases in Article 130.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/howtoinstallroitrackingconversioncodeonyoursite
    quotes:
      - 's=b.getElementByTagName(e)[0];'
      - 'document,''script'',''https://connect.facebook.net/en_US/ fbevents.js'')'
      - 'Go to Design > File Editor.'
      - 'some events may not work as intended on the Volusion platform'
      - 'Order[2] = Payment Amount'
      - 'Order[4] = Sales Tax Order[5] = Total Shipping Cost'
      - 'OrderDetails[X][2] = Product Code'
      - 'it will populate throughout your store'
      - 'window.dataLayer.push({ ''event'': ''purchase'','
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByTagName
    quotes:
      - 'The getElementsByTagName method of'
  - url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unterminated_string_literal
    quotes:
      - 'quotes and cannot split across multiple lines'
  - url: https://developers.facebook.com/docs/meta-pixel/reference
    quotes:
      - 'Required: ** `currency` and `value`'
      - 'Required for Advantage+ catalog ads:'
  - url: https://help.volusion.com/s/understanding-content-security-policy-csp-and-sub-resource-integrity-sri
    quotes:
      - 'You would add the connect.facebook.net domain to the Script Source and the Script Source (Element) resources.'
      - 'You would then add the www.facebook.com domain to the Image Source resources.'
  - url: https://help.volusion.com/s/premium-checkout
    quotes:
      - 'Google Tag Manager for enhanced tracking and analytics'
---

**Do not copy the pixel from Volusion's help article.** On 22 December 2026 the sample there had two mistakes, and either one keeps the pixel from loading:[^1]

- It calls `getElementByTagName`. The real method is `getElementsByTagName`.[^2]
- The address of Meta's script is broken over two lines in the middle of a string, which JavaScript does not allow.[^3]

Copy the base code from Meta Events Manager instead.

## Classic theme

Paste the base code above `</head>` in the template, through **Design → File Editor**.[^1] It records page views only. Volusion warns that some other pixel events may not work as intended on its platform,[^1] so test each one you add.

For purchases, put this in **[[fact:volusion#order_script_article]]**. We have not run it on a live store:

```html
<script>
  if (window.fbq && typeof Order !== 'undefined' && Order[0] && localStorage.getItem('metaOrder') !== String(Order[0])) {
    var ids = [];
    for (var i = 0; i < OrderDetails.length; i++) {
      ids.push(String(OrderDetails[i][2]));
    }
    fbq('track', 'Purchase', {
      value: parseFloat(Order[2]) || 0,
      currency: 'USD',
      content_type: 'product',
      content_ids: ids
    });
    localStorage.setItem('metaOrder', String(Order[0]));
  }
</script>
```

- Meta requires `currency` and `value` on a purchase, and product IDs for catalog ads.[^4] Change the currency if you do not sell in US dollars.
- The IDs sent are Volusion product codes.[^1] They must match the IDs in your Meta catalog.
- `Order[2]` is the payment amount. Tax and shipping are also available as `Order[4]` and `Order[5]`[^1] if you want to subtract them.
- The first line matters because the article loads on every page, not only after an order.[^1] The `localStorage` check keeps a page reload from sending the same order again.

## Site Designer and Premium Checkout

There is no File Editor here, and Google Tag Manager is the only tag integration Volusion lists for Premium Checkout.[^6] Load the pixel [through Tag Manager](doc:volusion/with/google-tag-manager), in both the storefront and the checkout setting.

Trigger the purchase tag on the `purchase` event that Volusion's Site Designer script for Article 130 pushes to the data layer.[^1] Do not use the script above as well. It would either count the order twice or, if Tag Manager has not loaded the pixel yet, find no `fbq` and do nothing.

## If the pixel is blocked

With Volusion's content security policy set to **Enforced**, allow `connect.facebook.net` under **Script Source** and **Script Source (Element)**, and `www.facebook.com` under **Image Source**.[^5] The [scripts page](doc:volusion/setup/add-scripts#if-the-security-policy-is-enforced) says where.
