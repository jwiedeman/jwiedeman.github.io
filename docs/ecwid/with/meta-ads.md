---
title: Meta Ads on Ecwid
summary: "Ecwid sends six pixel events by itself. ViewContent is for products, Purchase needs the shopper to come back, and AddPaymentInfo is not among them."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ecwid.com/blog/facebook-pixel-strategies-to-run-more-targeted-ads.html
    quotes:
      - "Use an Integration or Tag Manager"
      - "Select Ecwid from the list of official Facebook integrated partners."
      - "AddPaymentInfo: learn when people are halfway through their checkout."
      - "the Facebook pixel will trigger this when visitors view product or category pages"
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/apps-tracker-chunk-facebook-lknenabs.js
    quotes:
      - "m={SEARCH:`Search`,PAGE_VIEW:`PageView`,VIEW_CONTENT:`ViewContent`,ADD_TO_CART:`AddToCart`,INITIATE_CHECKOUT:`InitiateCheckout`,PURCHASE:`Purchase`}"
      - "content_name:e.product.name,content_type:`product`"
      - "return{value:n.amounts.total,currency:t"
      - "e.trackingInfo?.hashedOrderId??e.identifiers.orderId"
      - "L(r)||l(m.PAGE_VIEW)"
      - "u.includes(l)?b(u.indexOf(l)):d(m.PAGE_VIEW)"
      - "h={GRANT:`grant`,REVOKE:`revoke`}"
      - "i!==void 0&&(a.em=i),r!==void 0&&(a.ph=r)"
      - "{agent:`plecwid`}"
      - "n(`dataProcessingOptions`,[`LDU`],0,0)"
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/apps-product-browser-c576fyik.js
    quotes:
      - "Dr({page:W.CHECKOUT_ORDER_CONFIRMATION},r);return{facebookTrackingInfo:{cookieId:Fr(),clickId:Sr(),shouldAskTrackingConsent:t.value,isTrackingConsentAccepted:n.value"
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/tag_spa
    quotes:
      - "to stop sending `PageView` events on history state changes"
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/shared-dz4k1ao3.js
    quotes:
      - "u=M(()=>!o.value||s.value===H.ANALYTICS_ONLY||s.value===H.ACCEPT)"
      - "function ec(e){return e.type===$s.CLEAN_URL}"
  - url: https://www.ecwid.com/pricing
    quotes:
      - "Setting up the Meta Tag on your Ecwid store to monitor the performance of your Meta ads and run remarketing ads"
  - url: https://www.ecwid.com/blog/make-facebook-ads-more-effective.html
    quotes:
      - "Your Ecwid store automatically tracks the events through the Conversions API if:"
      - "Your store is connected to Facebook."
      - "Pixel and Facebook Page belong to the same Facebook business of the Admin user."
  - url: https://developers.facebook.com/docs/marketing-apis/data-processing-options
    quotes:
      - "To enable LDU and have Meta perform geolocation:"
      - "retargeting and measurement capabilities will be limited when Limited Data Use is enabled"
---

Connect the pixel from Meta's side. When you create it in Events Manager, choose the option to use an integration or partner and pick Ecwid from the list, then follow the wizard.[^1] The pixel is included in all four plans.[^6] The wording of Meta's buttons has changed since Ecwid wrote its guide.

What follows comes from the storefront's code as Ecwid served it on December 22, 2026,[^2] because Ecwid's published lists are older. Check it with your own store in Events Manager's test view.

## Browser events

The pixel code knows six events:[^2]

| Event | What to know |
|---|---|
| `PageView` | See [page views](#page-views) |
| `Search` | The search page opens |
| `ViewContent` | Built from one product's name, price and ID |
| `AddToCart` | One product and its value |
| `InitiateCheckout` | The cart's items and subtotal |
| `Purchase` | The order total, with an event ID made from the store ID and the order |

Ecwid's blog also promises `AddPaymentInfo`, and says that `ViewContent` covers category pages.[^1] Neither is in this code.[^2] If a campaign optimizes for `AddPaymentInfo`, check that the event still arrives.

`Purchase` is sent by the shopper's browser. Someone who pays on another site and never returns to the store is missed there.

## Page views

With clean store URLs, Ecwid does not send `PageView` for each view.[^2][^5] It leaves that to Meta's own script, which reacts to changes in the browser history.[^4] With hashbang URLs, Ecwid sends the event itself.

## Server events

When an order is placed, the storefront passes Meta's cookie ID and click ID, along with the shopper's consent, to Ecwid's checkout.[^3] Those values let Ecwid report the purchase from its own server, through Meta's Conversions API.

Ecwid says that it does this automatically if three things are true: the store is connected to Facebook, the pixel is set up, and the pixel and your Facebook Page belong to the same Meta business.[^7] It does not list the events on that page, so check in Events Manager which ones arrive from the server.

If you add your own Conversions API connection as well, `Purchase` is the event at risk of counting twice. Your event ID would have to match the one Ecwid's pixel sends.

## Consent and personal data

If the store asks for cookie consent, the pixel starts with consent revoked until the shopper accepts. Accepting analytics cookies only is enough to turn it on.[^2][^5] That may not be what your cookie notice says, so test that choice.

When Ecwid knows the shopper's email address and phone number, it hands them to the pixel.[^2] Say so in your privacy notice.

The pixel also always starts in Limited Data Use mode, with the location left for Meta to work out.[^2][^8] For shoppers in the US states that the mode covers, Meta limits retargeting and measurement.[^8]

## Remove old pixel code

If the same pixel is already on the page, Ecwid skips its first `PageView` but still sends the other events.[^2] Pixel code pasted into the site earlier, or a tag in [Tag Manager](doc:ecwid/with/google-tag-manager), can therefore count carts and purchases twice. Remove it before you connect.
