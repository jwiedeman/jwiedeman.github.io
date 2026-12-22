---
title: Google Tag Manager on Volusion
summary: Every Site Designer store needs the container ID entered in two places, or checkout is not tracked.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/google-tag-manager
    quotes:
      - 'choose Design > Site Designer from the main menu on the Admin Page'
      - 'Google Tag Manager must be enabled on your site using the Enable slider.'
      - 'In the ID field, you will enter your Google Tag Manager Container ID'
      - 'you must click the green Publish button at the top of the Theme page'
      - 'Google Tag Manager will be the last section in the Edit Block menu.'
      - 'Publishing for the first time will launch your Element site.'
      - 'Google Tag Manager can be linked using our Tags, Services & External Files block.'
  - url: https://help.volusion.com/s/premium-checkout
    quotes:
      - 'Premium Checkout supports integrations with: Google Tag Manager for enhanced tracking and analytics'
  - url: https://help.cartstack.com/article/59-volusion
    quotes:
      - 'At the very bottom of the page, there is an option to "Enable Google Tag Manager." Select the checkbox and enter your GTM ID into the field below.'
      - 'log into the Volusion dashboard and go to Settings, then Checkout'
      - 'you''ll also need to add the GTM ID there'
  - url: https://help.volusion.com/s/site-designer-themes
    quotes:
      - 'You must enable Premium Checkout in order to use Site Designer.'
  - url: https://help.volusion.com/s/howtoinstallroitrackingconversioncodeonyoursite
    quotes:
      - 'window.dataLayer.push({ ''event'': ''purchase'', ''ecommerce'': {'
      - '*Remember to update the GA4 ID within the script'
      - '''GA4_ID'': ''G-???????'''
      - 'Site Designer GA4 Article 130'
  - url: https://help.volusion.com/s/howtoplaceatestorder
    quotes:
      - 'click Place Order if using One Page Checkout, or Pay (amount) if using Premium Checkout. Once you place the order, you should be redirected to your Order Finished page.'
---

The storefront and Premium Checkout have separate settings. Site Designer requires Premium Checkout,[^4] so a Site Designer store always needs both.

| Part of the store | Where the `GTM-` ID goes |
|---|---|
| Site Designer storefront | **Design → Site Designer**, the **Tags, Services & External Files** block, last section: turn on **Google Tag Manager**, enter the ID, **Done**, then **Publish**[^1] |
| Premium Checkout, with any theme | **Settings → Checkout**, at the very bottom: tick **Enable Google Tag Manager**, enter the ID, save[^3] |
| Classic theme | The container snippet [in the template file](doc:volusion/setup/add-scripts#classic-theme-every-page) |

The checkout setting is described by CartStack, a tool vendor. Volusion confirms that the integration exists[^2] but does not show where the field is.

If the live store still runs a classic theme, do not use the Site Designer block. Its first publish switches the live store to Site Designer.[^1]

## Purchases

Premium Checkout sends the buyer to Volusion's order finished page,[^6] where [Article 130](doc:volusion/setup/add-scripts#after-an-order) runs. Volusion's Article 130 sample for Site Designer pushes a `purchase` event with GA4's `ecommerce` fields to the data layer.[^5] Trigger your purchase tags on that custom event.

The sample also has you fill in a `GA4_ID`,[^5] which points to Volusion sending the purchase to GA4 itself. Volusion does not explain the field. If you want the container to send GA4 purchases, leave Google Analytics off in the Site Designer blocks, place a test order and check that only one `purchase` arrives.

On a classic theme, Volusion's sample calls `gtag()` instead. Use the Site Designer version if you want a data layer event, and wrap it so that it runs only when there is an order:

```html
<script>
  if (typeof Order !== 'undefined' && Order[0]) {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'purchase',
      ecommerce: {
        transaction_id: String(Order[0]),
        currency: 'USD',
        value: Number(Order[2]),
        items: OrderDetails.map(function (d) {
          return { item_id: d[2], item_name: d[3], price: d[5], quantity: d[6] };
        })
      }
    });
  }
</script>
```

This is our shortened version and has not been run on a live store. Change the currency if you need to.

## Checkout steps

Volusion does not document what Premium Checkout puts in the data layer. Open Tag Manager's preview, place a test order and write down the events you see before you build tags on them. They could change without notice.
