---
title: Meta Ads on Volusion
summary: The pixel code printed in Volusion's help article contains a typing error that stops it; use the code from Meta and add purchases in Article 130.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.volusion.com/s/howtoinstallroitrackingconversioncodeonyoursite
---

**Do not copy the pixel from Volusion's help article.** As of December 2026 its sample calls `getElementByTagName`, which does not exist. The correct name is `getElementsByTagName`. The browser stops with an error and the pixel never loads. Copy the base code from Meta Events Manager instead.

Paste it above `</head>` in the template, through **Design → File Editor**. This records page views only. Volusion notes that some pixel events may not work as intended on its platform.

## Purchases

Add this in **[[fact:volusion#order_script_article]]**. It uses the arrays Volusion fills on the order finished page:

```html
<script>
  if (window.fbq && window.Order && Order[0] && localStorage.getItem('metaOrder') !== String(Order[0])) {
    var ids = [];
    for (var i = 0; i < (window.OrderDetails || []).length; i++) {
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

Change the currency if you do not sell in US dollars. The product codes must match the IDs in your Meta catalog for product retargeting to work. `Order[2]` is the payment amount, so it includes tax and shipping.

The `localStorage` check stops a page reload from sending the same order again.

With Premium Checkout, load the pixel through [Google Tag Manager](doc:volusion/with/google-tag-manager). Volusion lists no Meta integration for that checkout.
